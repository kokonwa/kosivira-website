import { useState, type FormEvent } from "react";
import { CONTACT_EMAIL } from "@/data/kosiviraData";
import { sendEnquiry } from "@/lib/enquiry";

const services = [
  { title: "Website design and development", availability: "Available for enquiries", detail: "Corporate, small business, personal, portfolio, e-commerce, landing, education and nonprofit websites, including redesigns." },
  { title: "Website management and technical support", availability: "Available for enquiries", detail: "Maintenance, updates, domain and hosting configuration, deployment, performance, responsive design and troubleshooting." },
  { title: "Software and digital solutions", availability: "Subject to project assessment", detail: "Custom software, business management systems, digital platforms, web and mobile apps, databases and process automation." },
  { title: "Cloud and DevOps solutions", availability: "Subject to project assessment", detail: "Application deployment, cloud infrastructure support, GitHub integrations, CI/CD, containers, infrastructure automation and consultation." },
  { title: "Artificial intelligence and emerging technology", availability: "Subject to project assessment", detail: "AI integration, AI-powered business tools, intelligent automation, digital transformation and emerging technology consultation." },
];

const requests = ["Request a quotation", "Book a consultation", "Start a project", "General business enquiry", "Technology project", "Research collaboration", "Funding or grant", "Strategic partnership", "Future industrial opportunity"];

export default function DigitalServices() {
  const [type, setType] = useState(requests[0]);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    if (status === "sending" || fields.get("_honey")) return;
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
      setStatus("error");
    }
  }

  return (
    <section className="mx-auto max-w-7xl px-5 pb-20 pt-32">
      <p className="text-xs font-bold uppercase tracking-widest text-bronze-300">Initial Commercial Focus</p>
      <h1 className="mt-3 font-display text-[clamp(2.4rem,6vw,4.6rem)] font-extrabold leading-tight">Kosivira <span className="text-gradient-gold">Digital Services</span></h1>
      <p className="mt-4 max-w-2xl text-white/75">Kosivira Digital Services provides practical digital solutions designed to help individuals, entrepreneurs, organizations and businesses establish, improve and manage their digital presence.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        {requests.slice(0, 3).map((request) => <a key={request} href="#enquiry" onClick={() => setType(request)} className="rounded-full border border-bronze-500/50 px-4 py-2 font-semibold text-bronze-300 hover:bg-bronze-500/15">{request}</a>)}
        <a href={"mailto:" + CONTACT_EMAIL} className="rounded-full border border-white/20 px-4 py-2 text-white/80">Contact the company</a>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <article key={service.title} className="rounded-2xl border border-white/10 bg-forest-900/60 p-5">
            <p className="text-xs font-semibold text-bronze-300">{service.availability}</p>
            <h2 className="mt-2 font-display text-xl font-bold">{service.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-white/70">{service.detail}</p>
          </article>
        ))}
      </div>
      <section className="mt-10 rounded-2xl border border-white/10 bg-forest-900/50 p-6">
        <h2 className="font-display text-2xl font-bold">Project portfolio</h2>
        <p className="mt-2 text-white/70">Explore KOSIVIRA's corporate website and its public innovation demonstrations.</p>
        <div className="mt-4 flex flex-wrap gap-4 text-bronze-300">
          <a href={import.meta.env.BASE_URL} className="underline">KOSIVIRA corporate website</a>
          <a href={import.meta.env.BASE_URL + "#innovation"} className="underline">Innovation demonstrations</a>
        </div>
      </section>
      <section id="enquiry" className="mt-10 rounded-2xl border border-bronze-600/25 bg-forest-900/60 p-5 sm:p-7">
        <h2 className="font-display text-2xl font-bold">Project enquiry</h2>
        <p className="mt-2 text-white/70">Tell us what you need. Custom packages and pricing depend on project scope, delivery timeline and support requirements.</p>
        <form onSubmit={submit} className="mt-5 grid gap-4 sm:grid-cols-2">
          <input type="hidden" name="_subject" value={"KOSIVIRA enquiry · " + type} />
          <input type="text" name="_honey" hidden tabIndex={-1} autoComplete="off" />
          <label className="enquiry-field">Full name<input name="name" autoComplete="name" required /></label>
          <label className="enquiry-field">Email<input name="email" type="email" autoComplete="email" required /></label>
          <label className="enquiry-field">Organization<input name="company" autoComplete="organization" /></label>
          <label className="enquiry-field">Enquiry type<select name="type" value={type} onChange={(event) => setType(event.target.value)}>{requests.map((request) => <option key={request}>{request}</option>)}</select></label>
          <label className="enquiry-field">Preferred timeline<input name="timeline" /></label>
          <label className="enquiry-field">Estimated budget and currency<input name="budget" /></label>
          <label className="enquiry-field sm:col-span-2">Project requirements<textarea name="message" rows={5} required /></label>
          <div className="sm:col-span-2">
            <p className="mb-3 text-sm text-white/65">Your enquiry is sent to KOSIVIRA by email through FormSubmit.</p>
            <button type="submit" disabled={status === "sending"} className="rounded-full bg-bronze-400 px-5 py-2.5 font-bold text-forest-950 disabled:opacity-60">{status === "sending" ? "Sending…" : "Send enquiry"}</button>
            {status === "sent" && <p role="status" className="mt-3 text-emerald-300">Your enquiry was submitted.</p>}
            {status === "error" && <p role="alert" className="mt-3 text-red-300">Your enquiry could not be sent. Try again or email <a href={"mailto:" + CONTACT_EMAIL} className="underline">{CONTACT_EMAIL}</a>.</p>}
          </div>
        </form>
      </section>
    </section>
  );
}
