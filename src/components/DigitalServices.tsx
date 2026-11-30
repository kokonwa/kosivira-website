import { useRef, useState, type FormEvent } from "react";
import { Browser, Wrench, Code, Cloud, Sparkle } from "@phosphor-icons/react";
import ServicesPortfolio from "@/components/ServicesPortfolio";
import { useT } from "@/data/kosiviraContent";
import { CONTACT_EMAIL, CONTACT_PHONES, WHATSAPP_LINK } from "@/data/kosiviraData";
import { sendEnquiry } from "@/lib/enquiry";
import { clearEnquiryValidation, localizeEnquiryValidation } from "@/lib/enquiry-validation";

const services = [
  { icon: Browser, title: "Website design and development", availability: "Available for enquiries", detail: "Corporate, small business, personal, portfolio, e-commerce, landing, education and nonprofit websites, including redesigns." },
  { icon: Wrench, title: "Website management and technical support", availability: "Available for enquiries", detail: "Maintenance, updates, domain and hosting configuration, deployment, performance, responsive design and troubleshooting." },
  { icon: Code, title: "Software and digital solutions", availability: "Subject to project assessment", detail: "Custom software, business management systems, digital platforms, web and mobile apps, databases and process automation." },
  { icon: Cloud, title: "Cloud and DevOps solutions", availability: "Subject to project assessment", detail: "Application deployment, cloud infrastructure support, GitHub integrations, CI/CD, containers, infrastructure automation and consultation." },
  { icon: Sparkle, title: "Artificial intelligence and emerging technology", availability: "Subject to project assessment", detail: "AI integration, AI-powered business tools, intelligent automation, digital transformation and emerging technology consultation." },
];

const requests = ["Request a quotation", "Book a consultation", "Start a project", "General business enquiry", "Technology project", "Research collaboration", "Funding or grant", "Strategic partnership", "Future industrial opportunity"];

export default function DigitalServices() {
  const { t } = useT();
  const sending = useRef(false);
  const [type, setType] = useState(requests[0]);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error" | "unconfirmed">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    if (sending.current || fields.get("_honey")) return;
    sending.current = true;
    setStatus("sending");
    try {
      if (!(await sendEnquiry(fields))) {
        setStatus("error");
        return;
      }
      form.reset();
      setType(requests[0]);
      setStatus("sent");
    } catch {
      setStatus("unconfirmed");
    } finally {
      sending.current = false;
    }
  }

  return (
    <section className="mx-auto max-w-7xl px-5 pb-20 pt-32">
      <p className="text-xs font-bold uppercase tracking-widest text-bronze-300">{t("Initial Commercial Focus")}</p>
      <h1 className="mt-3 font-display text-[clamp(2.4rem,6vw,4.6rem)] font-extrabold leading-tight">Kosivira <span className="text-gradient-gold">Digital Services</span></h1>
      <p className="mt-4 max-w-2xl text-white/75">{t("Kosivira Digital Services provides practical digital solutions designed to help individuals, entrepreneurs, organizations and businesses establish, improve and manage their digital presence.")}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        {requests.slice(0, 3).map((request) => <a key={request} href="#enquiry" onClick={() => setType(request)} className="rounded-full border border-bronze-500/50 px-4 py-2 font-semibold text-bronze-300 hover:bg-bronze-500/15">{t(request)}</a>)}
        <a href={"mailto:" + CONTACT_EMAIL} className="rounded-full border border-white/20 px-4 py-2 text-white/80">{t("Contact the company")}</a>
        <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 px-4 py-2 text-emerald-300 hover:bg-emerald-500/10">
          <img src={`${import.meta.env.BASE_URL}whatsapp-logo.svg`} alt="" width="18" height="18" />
          {t("Chat on WhatsApp")}
        </a>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <article key={service.title} className="rounded-2xl border border-white/10 bg-forest-900/60 p-5">
            <div className="mb-4 grid size-10 place-items-center rounded-xl bg-bronze-500/15 text-bronze-300"><service.icon size={24} aria-hidden="true" /></div>
            <p className="text-xs font-semibold text-bronze-300">{t(service.availability)}</p>
            <h2 className="mt-2 font-display text-xl font-bold">{t(service.title)}</h2>
            <p className="mt-2 text-sm leading-relaxed text-white/70">{t(service.detail)}</p>
          </article>
        ))}
      </div>
      <ServicesPortfolio />
      <section className="mt-10 rounded-2xl border border-white/10 bg-forest-900/50 p-6">
        <h2 className="font-display text-2xl font-bold">{t("Why Choose Kosivira Digital Services?")}</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-white/70">{t("Choose a focused scope for a new website, an improvement to an existing site, or ongoing technical support. We discuss priorities, ownership of project assets and post-launch support during scoping.")}</p>
        <h3 className="mt-6 font-display text-xl font-bold">{t("Custom service packages")}</h3>
        <p className="mt-2 text-white/70">{t("Ask for a website launch, a website refresh, ongoing maintenance, or a custom software assessment. Quotes are scoped to the deliverables, dependencies, and support agreed for each project.")}</p>
      </section>
      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold">{t("Project development process")}</h2>
        <ol className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[["Discovery", "Share your goals, audience, current tools and timeline."], ["Scope and quotation", "Agree on deliverables, responsibilities, and project-based pricing."], ["Build and review", "Review progress, content and functionality before launch."], ["Launch and handover", "Confirm deployment, access and any agreed ongoing support."]].map(([label, content]) => <li key={label} className="rounded-2xl border border-white/10 bg-forest-900/60 p-5"><h3 className="font-bold text-bronze-300">{t(label)}</h3><p className="mt-2 text-sm text-white/70">{t(content)}</p></li>)}
        </ol>
      </section>
      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold">{t("Frequently asked questions")}</h2>
        <div className="mt-4 grid gap-3">
          {[["Can you improve an existing website?", "Yes. Include your site link and the changes you need so we can assess its platform and scope."], ["Do you offer a fixed price?", "Pricing is quoted by project after reviewing scope, dependencies, timeline and support requirements."], ["Can you help with domains and hosting?", "Yes. We can discuss configuration, migration and deployment requirements as part of your enquiry."], ["Are advanced software or AI projects available?", "We assess the requirements, feasibility and expertise needed before confirming an advanced engagement."]].map(([question, answer]) => <details key={question} className="rounded-xl border border-white/10 bg-forest-900/50 p-4"><summary className="cursor-pointer font-semibold text-bronze-300">{t(question)}</summary><p className="mt-3 text-sm text-white/70">{t(answer)}</p></details>)}
        </div>
      </section>
      <section id="enquiry" className="mt-10 rounded-2xl border border-bronze-600/25 bg-forest-900/60 p-5 sm:p-7">
        <h2 className="font-display text-2xl font-bold">{t("Project enquiry")}</h2>
        <p className="mt-2 text-white/70">{t("Tell us what you need. Custom packages and pricing depend on project scope, delivery timeline and support requirements.")}</p>
        <div className="mt-3 flex flex-wrap gap-3 text-sm text-bronze-300"><a href={"mailto:" + CONTACT_EMAIL} className="underline">{CONTACT_EMAIL}</a>{CONTACT_PHONES.map((phone) => <a key={phone.href} href={phone.href} className="underline">{phone.label}</a>)}</div>
        <form onSubmit={submit} onInvalidCapture={(event) => localizeEnquiryValidation(event, t)} onInput={clearEnquiryValidation} className="mt-5 grid gap-4 sm:grid-cols-2">
          <input type="hidden" name="_subject" value={"KOSIVIRA enquiry · " + type} />
          <input type="text" name="_honey" hidden tabIndex={-1} autoComplete="off" />
          <label className="enquiry-field">{t("Full name")}<input name="name" autoComplete="name" required /></label>
          <label className="enquiry-field">{t("Email")}<input name="email" type="email" autoComplete="email" required /></label>
          <label className="enquiry-field">{t("Organization")}<input name="company" autoComplete="organization" /></label>
          <label className="enquiry-field">{t("Enquiry type")}<select name="type" value={type} onChange={(event) => setType(event.target.value)}>{requests.map((request) => <option key={request} value={request}>{t(request)}</option>)}</select></label>
          <label className="enquiry-field">{t("Preferred timeline")}<input name="timeline" /></label>
          <label className="enquiry-field">{t("Estimated budget and currency")}<input name="budget" /></label>
          <label className="enquiry-field sm:col-span-2">{t("Project requirements")}<textarea name="message" rows={5} required /></label>
          <div className="sm:col-span-2">
            <p className="mb-3 text-sm text-white/65">{t("Your enquiry is sent to KOSIVIRA by email through FormSubmit.")}</p>
            <button type="submit" disabled={status === "sending"} className="rounded-full bg-bronze-400 px-5 py-2.5 font-bold text-forest-950 disabled:opacity-60">{t(status === "sending" ? "Sending…" : "Send enquiry")}</button>
            {status === "sent" && <p role="status" className="mt-3 text-emerald-300">{t("Your enquiry was submitted.")}</p>}
            {status === "unconfirmed" && <p role="alert" className="mt-3 text-amber-200">{t("Delivery could not be confirmed. Email us before submitting again.")} <a href={"mailto:" + CONTACT_EMAIL} className="underline">{CONTACT_EMAIL}</a></p>}
              {status === "error" && <p role="alert" className="mt-3 text-red-300">{t("Your enquiry could not be sent. Try again or email")} <a href={"mailto:" + CONTACT_EMAIL} className="underline">{CONTACT_EMAIL}</a>.</p>}
          </div>
        </form>
      </section>
    </section>
  );
}
