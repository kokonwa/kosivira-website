(() => {
  const root = new URL("./", document.currentScript.src);
  const taglines = {
    en: "Engineering · Technology · Innovation · Enterprise",
    fr: "Ingénierie · Technologie · Innovation · Entreprise",
    de: "Ingenieurwesen · Technologie · Innovation · Wirtschaft",
    es: "Ingeniería · Tecnología · Innovación · Empresa",
    pt: "Engenharia · Tecnologia · Inovação · Empresa",
  };

  const header = document.createElement("header");
  header.className = "kosivira-demo-company-header";
  header.innerHTML = '<a class="kosivira-brand"><img alt="" width="48" height="48"><span class="kosivira-brand-wordmark"><span class="kosivira-brand-name" lang="en">KOSIVIRA</span><span class="kosivira-brand-company" lang="en">GOLDEN HORIZON LIMITED</span><span class="kosivira-brand-tagline"></span></span></a>';
  header.querySelector("a").href = new URL("#home", root);
  header.querySelector("img").src = new URL("kosivira-silver-emblem.webp", root);

  const tagline = header.querySelector(".kosivira-brand-tagline");
  function updateTagline() {
    tagline.textContent = (taglines[document.documentElement.lang] ?? taglines.en).replaceAll(" ·", " ·");
  }
  updateTagline();
  new MutationObserver(updateTagline).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"],
  });
  document.body.prepend(header);
})();
