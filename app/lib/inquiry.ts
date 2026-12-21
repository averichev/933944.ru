import { inquiryConsent } from "../content/site.ts";

export interface Inquiry {
  message: string;
  name: string;
  phone: string;
  email: string;
  product: string;
  consent: string;
  website: string;
}

type Problem = { field: keyof Inquiry; message: string };

// The same rules run before submitting and before composing the email.
export function validateInquiry(input: unknown): { data: Inquiry } | { error: Problem } {
  const invalid = (field: keyof Inquiry, message: string) => ({ error: { field, message } });
  if (!input || typeof input !== "object" || Array.isArray(input)) return invalid("message", "Проверьте данные заявки.");
  const fields = input as Record<string, unknown>;
  const data: Inquiry = { message: "", name: "", phone: "", email: "", product: "", consent: "", website: "" };
  for (const key of Object.keys(data) as (keyof Inquiry)[]) {
    const value = fields[key] ?? "";
    if (typeof value !== "string" || value.includes("\0") || (key !== "message" && /[\r\n]/.test(value))) {
      return invalid(key, "Проверьте значение поля.");
    }
    data[key] = value.trim();
  }
  if (data.website || data.product.length > 100) return invalid("message", "Проверьте данные заявки.");
  if (!data.message || data.message.length > 2000) return invalid("message", "Введите сообщение до 2000 знаков.");
  if (data.name.length > 80) return invalid("name", "Укажите имя до 80 знаков.");
  if (!data.phone && !data.email) return invalid("phone", "Укажите телефон или электронную почту для ответа.");
  if (data.phone && (!/^\+?[\d ()-]{7,32}$/.test(data.phone) || !/^\d{7,15}$/.test(data.phone.replace(/\D/g, "")))) {
    return invalid("phone", "Проверьте номер телефона. В нём должно быть от 7 до 15 цифр.");
  }
  if (data.email && (data.email.length > 254 || !/^[^\s@<>;,]+@[^\s@<>;,]+\.[^\s@<>;,]+$/.test(data.email))) {
    return invalid("email", "Проверьте адрес электронной почты.");
  }
  if (data.consent !== inquiryConsent.version) return invalid("consent", "Для отправки нужно согласие на обработку данных.");
  return { data };
}
