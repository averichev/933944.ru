import { createServer } from "node:http";
import { createTransport } from "nodemailer";
import { contact, inquiryConsent, site } from "../app/content/site.ts";
import { validateInquiry, type Inquiry } from "../app/lib/inquiry.ts";

const maxBytes = 16 * 1024;
type Mail = { to: string; subject: string; text: string };
type Delivery = (mail: Mail) => Promise<{ accepted: unknown[] }>;

function composeMail(data: Inquiry): Mail {
  // Visitor input belongs in plain text, never in the envelope or headers.
  return {
    to: contact.email,
    subject: "Запрос предложения с сайта ИСВО",
    text: [
      data.product && `Техника: ${data.product}`,
      data.name && `Имя: ${data.name}`,
      data.phone && `Телефон: ${data.phone}`,
      data.email && `Электронная почта: ${data.email}`,
      `\nСообщение:\n${data.message}`,
      `\nПри отправке отмечено согласие (редакция ${data.consent}, время сервера ${new Date().toISOString()}):`,
      inquiryConsent.label,
      ...inquiryConsent.text,
    ].filter(Boolean).join("\n"),
  };
}

export function createInquiryServer(deliver: Delivery | undefined, origin = new URL(site.url).origin) {
  return createServer({ requestTimeout: 15000 }, async (request, response) => {
    const reply = (code: number) => {
      response.writeHead(code, { "Content-Type": "application/json", "Cache-Control": "no-store" });
      response.end(JSON.stringify({ ok: code === 200 }));
    };
    if (request.url !== "/api/inquiry/") return reply(404);
    if (request.method !== "POST") return reply(405);
    if (request.headers.origin !== origin) return reply(403);
    if (request.headers["content-type"]?.split(";")[0].trim() !== "application/json") return reply(415);
    if (Number(request.headers["content-length"]) > maxBytes) return reply(413);

    let input: unknown;
    try {
      const chunks: Buffer[] = [];
      let size = 0;
      for await (const chunk of request) {
        size += chunk.length;
        if (size > maxBytes) return reply(413);
        chunks.push(chunk);
      }
      input = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    } catch {
      return reply(400);
    }
    const result = validateInquiry(input);
    if ("error" in result) return reply(422);
    if (!deliver) return reply(503);

    try {
      const receipt = await deliver(composeMail(result.data));
      return reply(receipt.accepted.includes(contact.email) ? 200 : 502);
    } catch {
      // SMTP errors can include the original request. Never return or log them.
      return reply(502);
    }
  });
}

if (import.meta.main) {
  const { ISVO_SMTP_USER: user, ISVO_SMTP_PASSWORD: pass } = process.env;
  const smtp = user && pass ? createTransport({
    host: "smtp.mail.ru", port: 465, secure: true,
    auth: { user, pass },
    connectionTimeout: 6000, greetingTimeout: 6000, socketTimeout: 10000,
    disableFileAccess: true, disableUrlAccess: true,
  }) : undefined;
  if (!smtp) console.warn("SMTP не настроен. Обработчик вернёт 503 для заявок.");
  const deliver = smtp ? (mail: Mail) => smtp.sendMail({ ...mail, from: user }) : undefined;
  createInquiryServer(deliver, process.env.ISVO_INQUIRY_ORIGIN).listen(14322, "127.0.0.1");
}
