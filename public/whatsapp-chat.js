const script = document.currentScript;
const labels = {
  en: "Chat with us",
  fr: "Discutez avec nous",
  de: "Chatten Sie mit uns",
  es: "Chatea con nosotros",
  pt: "Converse connosco",
};

const chat = document.createElement("a");
chat.className = "kosivira-whatsapp-chat";
chat.href = "https://wa.me/2347048156422?text=Hello%20KOSIVIRA%2C%20I%20would%20like%20to%20enquire%20about%20your%20services";
chat.target = "_blank";
chat.rel = "noopener noreferrer";

const icon = document.createElement("img");
icon.src = new URL("whatsapp-logo.svg", script.src).href;
icon.alt = "";
icon.width = 36;
icon.height = 36;

const tooltip = document.createElement("span");
tooltip.className = "kosivira-whatsapp-tooltip";
tooltip.setAttribute("aria-hidden", "true");
chat.append(icon, tooltip);
document.body.append(chat);

function updateLabel() {
  const label = labels[document.documentElement.lang] ?? labels.en;
  tooltip.textContent = label;
  chat.setAttribute("aria-label", label + " · WhatsApp");
}
updateLabel();
new MutationObserver(updateLabel).observe(document.documentElement, {
  attributes: true,
  attributeFilter: ["lang"],
});

// Yield the corner while scrolling past a link, button or form control.
let frame = 0;
function checkPlacement() {
  frame = 0;
  if (document.activeElement === chat) return;
  const { left, top, width, height } = chat.getBoundingClientRect();
  const controls = "a[href], button, input, select, textarea, summary, label, [role=button], [role=tab]";
  const covered = [0.2, 0.5, 0.8].some((x) => [0.2, 0.5, 0.8].some((y) =>
    document.elementsFromPoint(left + width * x, top + height * y).some(
      (element) => !chat.contains(element) && element.closest(controls),
    ),
  ));
  chat.classList.toggle("kosivira-whatsapp-yield", covered);
}
function schedulePlacement() {
  if (!frame) frame = requestAnimationFrame(checkPlacement);
}
window.addEventListener("scroll", schedulePlacement, { passive: true, capture: true });
window.addEventListener("resize", schedulePlacement);
window.addEventListener("load", schedulePlacement);
document.addEventListener("focusout", schedulePlacement);
document.addEventListener("focusin", schedulePlacement);
schedulePlacement();
