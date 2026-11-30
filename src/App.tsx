import { useEffect, useMemo, useState } from "react";
import { Toaster } from "sonner";
import { motion, MotionConfig } from "framer-motion";
import {
  EnvelopeSimple, MapPin,
  Phone, ShieldCheck, Target,
} from "@phosphor-icons/react";
import Header from "@/components/Header";
import BusinessHub from "@/components/BusinessHub";
import DigitalServices from "@/components/DigitalServices";
import { finalTranslation } from "@/data/finalTranslations";
import { DIGITAL_SERVICES_URL } from "@/data/strategy";
import FutureProductsAndLeadership from "@/components/FutureProductsAndLeadership";
import PartnershipAndNews from "@/components/PartnershipAndNews";
import {
  LEGAL_NAME, CONTACT_EMAIL, CONTACT_PHONES, HEADQUARTERS, WHATSAPP_LINK,
} from "@/data/kosiviraData";
import { LanguageContext, TRANSLATIONS, SectorIcon, useT } from "@/data/kosiviraContent";
import { SOCIALS } from "@/data/kosiviraData";
import type { Lang } from "@/types";

const VALUES = [
  { icon: "ShieldCheck", title: "Integrity & Governance", text: "We aim to build transparent governance, ethical business practices and accountable leadership." },
  { icon: "Target", title: "Durable Prosperity", text: "We aim to create lasting opportunities through responsible investment in water, energy, infrastructure and skills." },
  { icon: "Lightbulb", title: "Innovation First", text: "We pursue engineering and technology that improve how people live, work, learn, communicate and travel." },
  { icon: "Handshake", title: "Partnership Culture", text: "We seek research collaboration, grants and strategic partnerships for responsible growth." },
];

function About() {
  const { t } = useT();
  return (
    <section id="about" className="relative border-t border-white/5 bg-forest-900/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-bronze-400">
              <MapPin className="h-4 w-4" weight="fill" />{" "}{t("About our company")}
            </p>
            <h2 lang="en" className="mt-3 font-display text-[clamp(1.85rem,4vw,3.25rem)] font-extrabold uppercase leading-[1.05] text-white">{LEGAL_NAME}</h2>
            <p className="mt-3 font-display text-[clamp(1.25rem,2.3vw,1.75rem)] font-bold leading-snug text-white">{t("An enterprise built for")}{" "}<span className="text-gradient-gold">{t("generational impact")}</span>
            </p>
            <p className="mt-5 text-sm leading-relaxed text-white/70">
              {LEGAL_NAME}{" "}{t("is an emerging global enterprise founded in Nigeria with a long-term vision to advance engineering, technology, innovation, manufacturing and sustainable industrial development across multiple industries. Our journey begins with digital services, technology development and research. This commercial foundation supports future expansion into engineering, manufacturing, agriculture, healthcare, infrastructure, education, energy and commerce. Through research, entrepreneurship and responsible investment, KOSIVIRA aspires to build businesses that improve everyday life and create economic opportunities.")}</p>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-bronze-600/25 bg-forest-950/50 p-5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-bronze-300">{t("Our Mission")}</div>
                <h3 className="mt-2 font-display text-lg font-bold text-white">{t("Engineering the Future")}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-white/70">{t("To develop practical solutions, innovative technologies, responsible businesses and industrial capabilities that improve everyday life, create economic opportunities and contribute to sustainable global development.")}</p>
              </div>
              <div className="rounded-2xl border border-bronze-600/25 bg-forest-950/50 p-5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-bronze-300">{t("Our Vision")}</div>
                <h3 className="mt-2 font-display text-lg font-bold text-white">{t("Shaping Intelligent Living")}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-white/70">{t("To build a globally recognized, diversified enterprise that advances engineering, technology, industry and human development through innovation and sustainable growth.")}</p>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.45, delay: i * 0.06 }}
                className="flex flex-col rounded-2xl border border-white/10 bg-forest-900/50 p-5 transition hover:border-bronze-600/40"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-bronze-300/20 to-forest-700 text-bronze-300">
                  <SectorIcon name={v.icon} className="h-6 w-6" weight="fill" />
                </span>
                <h3 className="mt-4 font-display text-[15px] font-bold text-white">{t(v.title)}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-white/60">{t(v.text)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Newsletter() {
  const { t } = useT();
  return <p className="text-sm text-white/65">{t("Online subscriptions are currently unavailable.")}</p>;
}

function FooterAndContact({ isServicesPage }: { isServicesPage: boolean }) {
  const { t } = useT();
  const groups = [
    { title: "Explore", links: [["About Us", "#about"], ["Our Businesses", "#businesses"], ["Digital Services", DIGITAL_SERVICES_URL], ["Innovation & Research", "#innovation"], ["Our Industries", "#industries"], ["Future Products", "#products"]] },
    { title: "Corporate", links: [["Leadership", "#leadership"], ["Corporate Origins & Global Vision", "#operations"], ["Partner With Us", "#partner"], ["Social Impact", "#impact"], ["Corporate Newsroom", "#news"], ["Contact", "#contact"]] },
    { title: "Governance", links: [["Corporate Governance", "#governance"], ["Confidentiality", "#confidentiality"], ["Sustainability Commitments", "#sustainability"]] },
  ];
  return (
    <footer id="contact" className="relative border-t border-bronze-600/20 bg-forest-950">
      <div className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <img src={`${import.meta.env.BASE_URL}kosivira-silver-emblem.webp`} alt="" className="h-12 w-12 shrink-0 object-contain" />
              <span className="font-display text-lg font-bold uppercase text-white">{LEGAL_NAME}</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/55">{t("Kosivira Golden Horizon Limited is an emerging global enterprise advancing engineering, technology, innovation and sustainable industrial development across Africa and beyond.")}</p>
            <p className="mt-3 text-sm font-semibold text-bronze-300">{t("Building the Golden Horizon of Industry.")}</p>
            <p className="mt-1 text-sm text-white/70">{t("Born in Africa. Built for the World.")}</p>
            <div className="mt-5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-bronze-400">{t("Corporate Briefing")}</div>
              <div className="mt-2"><Newsletter /></div>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {groups.map((group) => <nav key={group.title} aria-label={t(group.title)}>
              <h2 className="text-xs font-bold uppercase tracking-wider text-bronze-400">{t(group.title)}</h2>
              <ul className="mt-3 space-y-2">{group.links.map(([label, href]) => <li key={label}><a href={href.startsWith("#") && isServicesPage && href !== "#contact" ? import.meta.env.BASE_URL + href : href} className="text-sm text-white/70 hover:text-bronze-300">{t(label)}</a></li>)}</ul>
            </nav>)}
          </div>

          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-bronze-400">{t("Contact")}</div>
            <div className="mt-4 space-y-3 text-sm text-white/70">
              <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-start gap-3 transition hover:text-bronze-300">
                <EnvelopeSimple className="mt-0.5 h-5 w-5 shrink-0 text-bronze-400" weight="fill" /> {CONTACT_EMAIL}
              </a>
              {WHATSAPP_LINK && (
                <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="flex items-start gap-3 transition hover:text-bronze-300">
                  <img src={`${import.meta.env.BASE_URL}whatsapp-logo.svg`} alt="" width="20" height="20" className="mt-0.5 shrink-0" /> {t("Chat on WhatsApp")}
                </a>
              )}
              <a href={isServicesPage ? "#enquiry" : DIGITAL_SERVICES_URL + "#enquiry"} className="text-bronze-300 underline">{t("Send a business enquiry")}</a>
              {CONTACT_PHONES.map((phone) => (
                <a key={phone.href} href={phone.href} className="flex items-start gap-3 transition hover:text-bronze-300">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-bronze-400" weight="fill" /> {phone.label}
                </a>
              ))}
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-bronze-400" weight="fill" />
                <div>
                  <p className="font-semibold text-white">{t("Founded in")}{" "}{t(HEADQUARTERS)}.</p>
                </div>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {SOCIALS.map((s) => (
                <a key={s.name} href={s.url} target="_blank" rel="noreferrer" aria-label={s.name}
                  className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-forest-900/60 text-white/60 transition hover:border-bronze-500/50 hover:text-bronze-300">
                  <SectorIcon name={s.icon} className="h-5 w-5" weight="fill" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-white/40">© {new Date().getFullYear()} {LEGAL_NAME}{t(". All rights reserved.")}</p>
          <div className="flex items-center gap-2 text-xs text-white/40">
            <ShieldCheck className="h-4 w-4 text-bronze-400" weight="fill" />{" "}{t("Responsible Enterprise")}</div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = window.localStorage.getItem("kosivira-lang");
      return saved && Object.hasOwn(TRANSLATIONS, saved) ? saved as Lang : "en";
    } catch {
      return "en";
    }
  });
  const isServicesPage = window.location.pathname.endsWith("/digital-services.html");
  const [prefillSector, setPrefillSector] = useState("");

  useEffect(() => {
    try { window.localStorage.setItem("kosivira-lang", lang); } catch { /* Language remains available for this page. */ }
      document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t: (key: string) => TRANSLATIONS[lang][key] ?? finalTranslation(lang, key) ?? TRANSLATIONS.en[key] ?? key,
    }),
    [lang]
  );

  const { t } = value;

  return (
    <LanguageContext.Provider value={value}>
      <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-forest-950 text-white">
        <Header isServicesPage={isServicesPage} />
        <main>
          {isServicesPage ? <DigitalServices /> : <>
          <About />
          <section id="operations" className="border-t border-white/5 bg-forest-950 px-5 py-16 sm:py-20">
            <div className="mx-auto max-w-7xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-bronze-400">{t("Founded in Nigeria")}</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">{t("Corporate Origins & Global Vision")}</h2>
              <div className="mt-6 flex items-start gap-4 rounded-2xl border border-bronze-600/25 bg-forest-900/50 p-5 sm:p-6">
                <MapPin className="mt-1 h-6 w-6 shrink-0 text-bronze-300" weight="fill" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-xl font-bold text-white">{t(HEADQUARTERS)}</h3>
                  <p className="mt-1 text-sm font-semibold text-bronze-300">{t("Founding location")}</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{t("Founded in Nigeria with a global outlook, KOSIVIRA is building the foundation for future commercial, technological and industrial expansion across Africa and international markets.")}</p>
                </div>
              </div>
            </div>
          </section>
          <BusinessHub onPropose={setPrefillSector} />
          <FutureProductsAndLeadership />
          <PartnershipAndNews prefill={prefillSector} />
          </>}
        </main>
        <FooterAndContact isServicesPage={isServicesPage} />
      </div>
      <Toaster theme="dark" position="top-center" richColors toastOptions={{ style: { background: "#0a1f18", color: "#eef2ef" } }} />
      </MotionConfig>
    </LanguageContext.Provider>
  );
}
