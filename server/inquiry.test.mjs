import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { contact, inquiryConsent, site } from "../app/content/site.ts";
import { createInquiryServer } from "./inquiry.ts";

const origin = new URL(site.url).origin;
const sample = { product: "ПВУ-18", message: "Подберите комплектацию", phone: "+7 (000) 000-00-00", consent: inquiryConsent.version };

async function start(t, deliver) {
  const server = createInquiryServer(deliver);
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => server.close());
  const url = `http://127.0.0.1:${server.address().port}/api/inquiry/`;
  return (data, options = {}) => fetch(url, {
    method: "POST",
    headers: { origin, "content-type": "application/json" },
    body: typeof data === "string" ? data : JSON.stringify(data),
    ...options,
  });
}

test("Принимается телефон или почта. Адрес получателя фиксирован, согласие и модель передаются", async t => {
  const letters = [];
  const post = await start(t, async mail => {
    letters.push(mail);
    return { accepted: [contact.email] };
  });
  for (const data of [sample, { ...sample, name: "Тест", phone: "", email: "test@example.org", to: "other@example.org" }]) {
    const response = await post(data);
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { ok: true });
    const mail = letters.at(-1);
    assert.equal(mail.to, contact.email);
    for (const expected of [data.product, data.message, data.phone || data.email, inquiryConsent.version, inquiryConsent.label]) {
      assert.ok(mail.text.includes(expected));
    }
    assert.ok(!mail.text.includes("other@example.org"));
  }
  assert.equal(letters.length, 2);
});

test("Некорректные запросы и спам не попадают в почту", async t => {
  let calls = 0;
  const post = await start(t, async () => { calls++; });
  for (const invalid of [
    { consent: "" }, { consent: "old" }, { consent: true }, { message: "   " }, { message: "x".repeat(2001) },
    { phone: "" }, { phone: "12 34" }, { email: "не адрес" }, { name: ["имя"] }, { website: "spam" },
    { product: "СКР\r\nBcc: other@example.org" }, { email: "test@example.org\nCc: user@example.org" },
  ]) assert.equal((await post({ ...sample, ...invalid })).status, 422);
  assert.equal((await post(null)).status, 422);
  assert.equal((await post("{")).status, 400);
  assert.equal((await post("x".repeat(16400))).status, 413);
  assert.equal((await post(sample, { headers: { origin: "https://example.org" } })).status, 403);
  assert.equal((await post(sample, { headers: { origin, "content-type": "text/plain" } })).status, 415);
  assert.equal((await post(undefined, { method: "GET" })).status, 405);
  assert.equal(calls, 0);
});

test("Нет успешного ответа без подтверждения SMTP", async t => {
  for (const deliver of [undefined, async () => ({ accepted: [] }), async () => { throw Error(sample.message); }]) {
    const post = await start(t, deliver);
    const response = await post(sample);
    assert.equal(response.status, deliver ? 502 : 503);
    assert.deepEqual(await response.json(), { ok: false });
  }
});
