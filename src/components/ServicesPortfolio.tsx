import { ArrowUpRight } from "@phosphor-icons/react";
import { useT } from "@/data/kosiviraContent";

type PortfolioProject = {
  id: string;
  name: string;
  category: string;
  description: string;
  href?: string;
  action?: string;
};

const base = import.meta.env.BASE_URL;
const commercial: PortfolioProject[] = [
  { id: "innoeki", name: "Innoeki Clothings International", category: "Fashion and commercial website", description: "A public fashion site presenting the Innoeki ready-to-wear clothing and footwear brand.", href: "https://innoekiclothingsinternational.it.com/", action: "View Website" },
  { id: "ageno", name: "Ageno Mining", category: "Industrial website development", description: "Industrial website project for Ageno Mining. Its public address and screenshot are pending verification." },
];

const corporate: PortfolioProject[] = [
  { id: "kosivira", name: "KOSIVIRA Corporate Website", category: "Corporate website development", description: "A public corporate site presenting KOSIVIRA’s services, research and industry interests.", href: base },
];

const technology: PortfolioProject[] = [
  { id: "connect", name: "Kosivira Connect", category: "Device registration demonstration", description: "A concept demo showing QR activation, serial-number registration and a product dashboard.", href: base + "kosivira-connect.html" },
  { id: "drivepass", name: "Kosivira DrivePass", category: "Vehicle documentation demonstration", description: "A fictional vehicle profile and documentation workflow with a simulated QR view.", href: base + "kosivira-drivepass.html" },
  { id: "blind-date", name: "Blind Date", category: "Social connection application", description: "A public test application for avatar-based discovery, friendship and dating, with optional identity reveal.", href: "https://blind-date.f-ezeonyebuchi5864.workers.dev/" },
  { id: "detectaid", name: "Kosivira DetectAid", category: "Assistive technology demonstration", description: "A digital test bench for proposed assistive navigation and obstacle awareness.", href: base + "detectaid.html" },
  { id: "secure", name: "Kosivira Secure", category: "Device security demonstration", description: "The Secure view in Kosivira Connect simulates device ownership, recovery, and authorized locking.", href: base + "kosivira-connect.html" },
];

export default function ServicesPortfolio() {
  const { t } = useT();
  return (
    <section id="portfolio" className="mt-10">
      <h2 className="font-display text-2xl font-bold">{t("Project portfolio")}</h2>
      {[
        { title: "Commercial and Industrial Website Development", projects: commercial },
        { title: "Corporate Website Development", projects: corporate },
        { title: "Internal technology and innovation", projects: technology },
      ].map((group) => (
        <section key={group.title} className="mt-7">
          <h3 className="mb-4 font-display text-xl font-bold">{t(group.title)}</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {group.projects.map((project) => (
              <article key={project.id} className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-forest-900/60">
                {project.href && <img src={base + "portfolio/" + project.id + ".webp"} alt={project.name + " · " + t("Website screenshot")} loading="lazy" decoding="async" width={900} height={638} className="aspect-[900/638] w-full bg-forest-950 object-contain" />}
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-semibold text-bronze-300">{t(project.category)}</p>
                  <h4 className="mt-2 font-display text-lg font-bold">{project.name}</h4>
                  <p className="mt-2 pb-4 text-sm leading-relaxed text-white/70">{t(project.description)}</p>
                  {project.href && <a href={project.href} aria-label={t(project.action ?? "View Project") + " · " + project.name} className="mt-auto inline-flex self-start items-center gap-2 rounded-full border border-bronze-500/50 px-4 py-2 text-sm font-bold text-bronze-300 hover:bg-bronze-500/15">
                    {t("View Project")} <ArrowUpRight size={15} aria-hidden="true" />
                  </a>}
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </section>
  );
}
