(() => {
  "use strict";

  let language = "en";
  try {
    const saved = localStorage.getItem("kosivira-lang");
    if (["en", "fr", "de", "es", "pt"].includes(saved)) language = saved;
  } catch {
    // English remains available with storage disabled.
  }
  if (language === "en") return;

  const languageIndex = { fr: 0, de: 1, es: 2, pt: 3 }[language];
  const script = document.currentScript;
  const dictionaryUrl = new URL("demo-translations.json", script.src);
  const ignored = "script, style, textarea, #summary-name, #summary-contact, #summary-vehicle, #summary-plate";
  const attributes = ["placeholder", "aria-label", "alt", "title"];
  const normalize = (value) => value.trim().replace(/\s+/g, " ");

  fetch(dictionaryUrl).then((response) => {
    if (!response.ok) throw Error("Local demo translations unavailable");
    return response.json();
  }).then((dictionary) => {
    const translated = (value) => {
      const key = normalize(value);
      return Object.hasOwn(dictionary, key) ? dictionary[key][languageIndex] : undefined;
    };

    function translateText(node) {
      if (node.parentElement?.closest(ignored)) return;
      const value = translated(node.data);
      if (!value) return;
      const option = node.parentElement?.closest("option");
      if (option && !option.hasAttribute("value")) option.value = option.text;
      node.data = node.data.replace(/\S[\s\S]*\S|\S/, value);
    }

    function translateElement(element) {
      if (element.closest(ignored)) return;
      for (const attribute of attributes) {
        const oldValue = element.getAttribute(attribute);
        const value = oldValue && translated(oldValue);
        if (value) element.setAttribute(attribute, value);
      }
      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) translateText(walker.currentNode);
    }

    for (const element of document.querySelectorAll("title, body, body [placeholder], body [aria-label], body [alt], body [title]")) {
      translateElement(element);
    }
    const description = document.querySelector('meta[name="description"]');
    const localizedDescription = description && translated(description.content);
    if (localizedDescription) description.content = localizedDescription;
    document.documentElement.lang = language;

    const observer = new MutationObserver((mutations) => {
      observer.disconnect();
      for (const mutation of mutations) {
        if (mutation.type === "characterData") translateText(mutation.target);
        for (const node of mutation.addedNodes) {
          if (node.nodeType === Node.TEXT_NODE) translateText(node);
          if (node.nodeType === Node.ELEMENT_NODE) {
            translateElement(node);
            node.querySelectorAll("[placeholder], [aria-label], [alt], [title]").forEach(translateElement);
          }
        }
      }
      observer.observe(document.body, { subtree: true, childList: true, characterData: true });
    });
    observer.observe(document.body, { subtree: true, childList: true, characterData: true });
  }).catch(() => {
    // The demonstrations retain their original English copy if the bundle fails to load.
  });
})();

