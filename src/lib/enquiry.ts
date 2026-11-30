import { CONTACT_EMAIL } from "@/data/kosiviraData";

export async function sendEnquiry(fields: FormData) {
  const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(Object.fromEntries(fields)),
    redirect: "error",
    signal: AbortSignal.timeout(45000),
  });
  const result = await response.json();
  return response.ok && (result?.success === true || result?.success === "true");
}
