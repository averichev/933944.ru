import { validateInquiry } from "../lib/inquiry";

export function setupInquiry(dialog: HTMLDialogElement) {
  const form = dialog.querySelector("form")!;
  const fields = form.querySelector("fieldset")!;
  const product = form.querySelector<HTMLInputElement>('[name="product"]')!;
  const button = form.querySelector("button span")!;
  const status = form.querySelector<HTMLElement>('[role="status"]')!;
  const consent = form.querySelector("details")!;

  let invalidField: HTMLInputElement | HTMLTextAreaElement | null = null;
  const clearFeedback = () => {
    invalidField?.setCustomValidity("");
    invalidField = null;
    status.textContent = "";
  };
  form.addEventListener("input", clearFeedback);
  form.addEventListener("reset", clearFeedback);
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (fields.disabled || fields.hidden) return;
    const result = validateInquiry(Object.fromEntries(new FormData(form)));
    if ("error" in result) {
      invalidField = form.querySelector<HTMLInputElement | HTMLTextAreaElement>(`[name="${result.error.field}"]`)!;
      invalidField.setCustomValidity(result.error.message);
      invalidField.reportValidity();
      return;
    }

    fields.disabled = true;
    button.textContent = "Отправляем…";
    status.textContent = "";
    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
        credentials: "omit",
        redirect: "error",
        signal: AbortSignal.timeout(30000),
      });
      if (response.status === 429) {
        status.textContent = "Много запросов. Повторите отправку через минуту или позвоните нам.";
      } else if (response.status === 422) {
        status.textContent = "Проверьте поля и согласие. Если страница давно открыта, обновите её.";
      } else if (response.ok && (await response.json()).ok === true) {
        form.reset();
        fields.hidden = true;
        status.textContent = "Заявка отправлена. Специалист свяжется с вами по указанным контактам.";
      } else {
        throw new Error("Missing delivery confirmation");
      }
    } catch {
      status.textContent = "Не удалось подтвердить отправку. Попробуйте ещё раз, напишите нам на почту или позвоните.";
    } finally {
      fields.disabled = false;
      button.textContent = "Отправить";
      if (dialog.open) status.focus();
    }
  });

  return (model = "") => {
    if (fields.disabled) return;
    if (fields.hidden || model !== product.value) {
      form.reset();
      fields.hidden = false;
      consent.open = false;
    }
    product.value = model;
  };
}
