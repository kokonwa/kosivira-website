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
  { name: "Kosivira DetectAid", image: "kosivira-detectaid.webp", alt: "Assistive wristwatch and companion earbud with obstacle and navigation cues", stage: "Digital Demonstration", file: "detectaid.html", descriptionKey: "detectaidDescription", detail: "Assistive wearable navigation research exploring a wristwatch-style device and companion audio device. The existing digital test bench illustrates proposed obstacle detection, environmental awareness and navigation assistance. The physical wearable is a concept." },
  { name: "Kosivira Connect", image: "kosivira-connect.webp", alt: "Device registration dashboard and phone showing QR activation", stage: "Digital Demonstration", file: "kosivira-connect.html", descriptionKey: "connectDescription", detail: "A proposed device registration and ownership platform with QR and serial-number registration, records and post-purchase support." },
  { name: "Kosivira Secure", image: "kosivira-secure.webp", alt: "Device security controls for pairing, verification and recovery on a phone", stage: "Digital Demonstration", file: "kosivira-connect.html", descriptionKey: "secureDescription", detail: "Connect's proposed security capability covers ownership verification, recovery, location and authorized locking or unlocking. Remote management depends on supported hardware, operating-system permissions, manufacturer integrations and partnerships." },
  { name: "Kosivira DrivePass", image: "kosivira-drivepass.webp", alt: "Vehicle ownership dashboard and registration records on a laptop", stage: "Digital Demonstration", file: "kosivira-drivepass.html", descriptionKey: "drivepassDescription", detail: "A concept for vehicle registration records, ownership verification and document management. The existing digital demonstration uses fictional data." },
  { name: "Blind Date", image: "kosivira-blind-date.webp", alt: "Avatar-based profile discovery and social connection screens", stage: "Digital Demonstration", url: "https://blind-date.f-ezeonyebuchi5864.workers.dev/", descriptionKey: "blindDateDescription", detail: "An avatar-based social platform for friendship, dating and meaningful relationships across borders. Shared interests and optional identity reveal let connections begin before appearance." },
  { name: "Test A", image: "kosivira-test-a.webp", alt: "Autonomous vehicle research car with environmental sensors", stage: "Research & Exploration", descriptionKey: "testADescription", detail: "A future engineering research initiative exploring automotive engineering, intelligent mobility and autonomous systems." },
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
            <h3 className="mt-2 font-display text-2xl font-bold">{t("Kosivira Digital Services")}</h3>
            <p className="mt-3 max-w-2xl text-white/70">{t("servicesIntro")}</p>
            <a href={DIGITAL_SERVICES_URL} className="mt-5 inline-block rounded-full bg-bronze-400 px-5 py-2.5 font-bold text-forest-950">{t("exploreServices")}</a>
          </article>
        )}
        {category === "innovation" && (
          <div className="mt-7">
            <h3 className="font-display text-2xl font-bold">{t("innovationHeading")}</h3>
            <p className="mt-3 text-white/70">{t("KOSIVIRA explores emerging technologies and engineering opportunities to develop practical solutions that address real-world challenges and improve everyday life.")}</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <article key={project.name} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-forest-900/60 transition hover:border-bronze-500/40">
                  <div className="overflow-hidden bg-forest-950">
                    <img src={import.meta.env.BASE_URL + project.image} alt={t(project.alt)} width={380} height={356} loading="lazy" decoding="async" className="aspect-[380/356] w-full object-contain motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.025]" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                  <p className="mb-2 text-xs text-white/65">{t("conceptArtwork")}</p>
                  <p className="text-xs font-semibold text-bronze-300">{t(project.stage)}</p>
                  <h4 className="mt-2 font-display text-xl font-bold">{project.name}</h4>
                  <p className="mt-2 text-sm leading-relaxed pb-4 text-white/70">{t(project.descriptionKey) === project.descriptionKey ? project.detail : t(project.descriptionKey)}</p>
                  {(project.url || project.file) && <a className="mt-auto self-start rounded-full border border-bronze-500/60 px-4 py-2 text-sm font-bold text-bronze-300 hover:bg-bronze-500/15" aria-label={t("Open {project} demo").replace("{project}", project.name)} href={project.url ?? import.meta.env.BASE_URL + project.file}>{t("exploreDemo")}</a>}
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-6 text-sm leading-relaxed text-white/65">{t("Strategic research interests include AI, robotics, mechanical, electrical and metallurgical engineering, industrial automation, microelectronics, embedded systems, consumer electronics, smart devices, advanced manufacturing, sustainable technologies, mobility and accessibility.")}</p>
          </div>
        )}
      </div>
      <div hidden={category !== "industries"}><BusinessesDirectory onPropose={onPropose} /></div>
    </section>
  );
}
