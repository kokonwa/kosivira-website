import type { FormEvent } from "react";

type Translate = (text: string) => string;

export function localizeEnquiryValidation(event: FormEvent<HTMLFormElement>, t: Translate) {
  const field = event.target;
  if (!(field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement)) return;
  if (field.validity.valueMissing) field.setCustomValidity(t("Please complete this field."));
  else if (field.validity.typeMismatch && field instanceof HTMLInputElement && field.type === "email") {
    field.setCustomValidity(t("Please enter a valid email address."));
  }
}

export function clearEnquiryValidation(event: FormEvent<HTMLFormElement>) {
  const field = event.target;
  if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement) {
    field.setCustomValidity("");
  }
}
