import { useEffect, useState } from "react";
import BusinessesDirectory from "@/components/BusinessesDirectory";
import { DIGITAL_SERVICES_URL } from "@/data/strategy";
import { useT } from "@/data/kosiviraContent";

const categories = ["services", "innovation", "industries"] as const;
type BusinessCategory = typeof categories[number];

function currentCategory(): BusinessCategory {
  const hash = window.location.hash.slice(1);
  return categories.find((category) => category === hash) ?? "services";
}

const projects = [
  { name: "Kosivira DetectAid", stage: "Digital Demonstration", file: "detectaid.html", detail: "Assistive wearable navigation research exploring a wristwatch-style device and companion audio device. The test bench illustrates proposed environmental awareness features." },
  { name: "Kosivira Connect", stage: "Digital Demonstration", file: "kosivira-connect.html", detail: "A proposed device registration and ownership platform with QR and serial-number registration, records and post-purchase support." },
  { name: "Kosivira Secure", stage: "Digital Demonstration", file: "kosivira-connect.html", detail: "Connect's proposed security capability covers ownership verification, recovery, location and authorized locking or unlocking. Remote management depends on supported hardware, operating-system permissions, manufacturer integrations and partnerships." },
  { name: "Kosivira DrivePass", stage: "Digital Demonstration", file: "kosivira-drivepass.html", detail: "A vehicle records and ownership-support concept. The demo illustrates a document workflow using fictional data." },
  { name: "Blind Date", stage: "Digital Demonstration", url: "https://blind-date.f-ezeonyebuchi5864.workers.dev/", detail: "A social connection platform exploring avatar-based interactions and optional identity reveal, so meaningful connections can begin before physical appearance." },
  { name: "Test A", stage: "Research & Exploration", detail: "A future engineering research initiative exploring automotive engineering, intelligent mobility and autonomous systems." },
];

export default function BusinessHub({ onPropose }: { onPropose: (sector: string) => void }) {
  const [category, setCategory] = useState(currentCategory);
  const { t, lang } = useT();
  useEffect(() => {
    const sync = () => {
      const next = window.location.hash.slice(1);
      if (next === "businesses" || categories.some((id) => id === next)) {
        setCategory(currentCategory());
        if (next !== "businesses") document.getElementById("businesses")?.scrollIntoView();
      }
    };
    window.addEventListener("hashchange", sync);
    sync();
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <section id="businesses" className="border-t border-white/5 bg-forest-950 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <p lang={lang} className="text-xs font-bold uppercase tracking-widest text-bronze-400">{t("businesses")}</p>
        <h2 lang={lang} className="mt-3 font-display text-4xl font-extrabold">{t("businessVision")}</h2>
        <p lang={lang} className="mt-3 text-white/65">{t("businessIntro")}</p>
        <nav lang={lang} aria-label={t("businesses")} className="mt-6 flex flex-wrap gap-2">
          {categories.map((id) => (
            <a key={id} id={id} href={"#" + id} aria-current={id === category ? "location" : undefined}
              className={id === category ? "rounded-full border border-bronze-500 bg-bronze-500/15 px-4 py-2 text-bronze-300" : "rounded-full border border-white/15 px-4 py-2 text-white/75 hover:border-bronze-500"}>
              {t(id)}
            </a>
          ))}
        </nav>
        {category === "services" && (
          <article className="mt-7 rounded-2xl border border-bronze-600/25 bg-forest-900/60 p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-bronze-300">{t("servicesStage")}</p>
            <h3 className="mt-2 font-display text-2xl font-bold">Kosivira Digital Services</h3>
            <p className="mt-3 max-w-2xl text-white/70">{t("servicesIntro")}</p>
            <a href={DIGITAL_SERVICES_URL} className="mt-5 inline-block rounded-full bg-bronze-400 px-5 py-2.5 font-bold text-forest-950">{t("exploreServices")}</a>
          </article>
        )}
        {category === "innovation" && (
          <div className="mt-7">
            <h3 className="font-display text-2xl font-bold">{t("innovationHeading")}</h3>
            <p className="mt-3 text-white/70">KOSIVIRA explores emerging technologies and engineering opportunities to develop practical solutions that address real-world challenges and improve everyday life.</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <article key={project.name} className="rounded-2xl border border-white/10 bg-forest-900/60 p-5">
                  <p className="text-xs font-semibold text-bronze-300">{project.stage}</p>
                  <h4 className="mt-2 font-display text-xl font-bold">{project.name}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{project.detail}</p>
                  {(project.url || project.file) && <a className="mt-4 inline-block text-sm font-semibold text-bronze-300 underline" href={project.url ?? import.meta.env.BASE_URL + project.file}>Open {project.name} demo</a>}
                </article>
              ))}
            </div>
            <p className="mt-6 text-sm leading-relaxed text-white/65">Strategic research interests include AI, robotics, mechanical, electrical and metallurgical engineering, industrial automation, microelectronics, embedded systems, consumer electronics, smart devices, advanced manufacturing, sustainable technologies, mobility and accessibility.</p>
          </div>
        )}
      </div>
      <div hidden={category !== "industries"}><BusinessesDirectory onPropose={onPropose} /></div>
    </section>
  );
}
