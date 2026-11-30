import { createContext, useContext, createElement } from "react";
import {
  Airplane, Armchair, Baby, Bed, Buildings, Car, Cloud, Coins, Cpu, Drop,
  FacebookLogo, Globe, GraduationCap, House, InstagramLogo, LinkedinLogo,
  Nut, PaintBucket, Pill, Recycle, ShieldCheck, Target, Lightbulb, Handshake, Sun, TShirt, XLogo, Truck, YoutubeLogo,
} from "@phosphor-icons/react";
import type { FutureProduct, Lang, Leader, NewsArticle, TimelineEvent } from "@/types";
import { FOUNDER_PORTRAIT, IMG } from "@/data/kosiviraData";

// ---------- Icon registry (sector + social icon names -> components) ----------
export const ICON_MAP: Record<string, React.ComponentType<{ className?: string; weight?: "thin" | "light" | "regular" | "bold" | "fill" | "duotone" }>> = {
  Drop, Buildings, PaintBucket, Car, Sun, Truck, Armchair, Nut, Bed, Airplane,
  ShieldCheck, Target, Lightbulb, Handshake, Baby, Globe, Pill, TShirt, House, Recycle, Coins, Cloud, Cpu, GraduationCap,
  LinkedinLogo, InstagramLogo, XLogo, FacebookLogo, YoutubeLogo,
};

export function SectorIcon({ name, className, weight }: { name: string; className?: string; weight?: "regular" | "fill" | "bold" }) {
  const Cmp = ICON_MAP[name] ?? Globe;
  return createElement(Cmp, { className, weight: weight ?? "regular" });
}

// ---------- Future Products ----------
export const FUTURE_PRODUCTS: FutureProduct[] = [
  { id: "p-water", title: "Kosivira Spring 50cl", sector: "Water", label: "Concept Design", image: IMG.water, specs: ["BPA-free rPET", "Drinking-water quality targets", "Energy-efficient packaging"] },
  { id: "p-vehicle", title: "GV-1 Utility Platform", sector: "Automotive", label: "Concept Design", image: IMG.logistics, specs: ["EV-ready chassis", "Fleet telematics", "Modular body"] },
  { id: "p-furniture", title: "Horizon Lounge Series", sector: "Furniture", label: "Concept Design", image: IMG.furniture, specs: ["Responsibly sourced hardwood", "Contract grade", "Circular frames"] },
  { id: "p-fastener", title: "KX Structural Anchor", sector: "Hardware", label: "Concept Design", image: IMG.construction, specs: ["Grade 10.9", "Hot-dip coated", "Seismic performance target"] },
  { id: "p-agri", title: "Terra Seeder 400", sector: "Agritech", label: "Concept Design", image: IMG.agritech, specs: ["Precision drill", "Solar assist", "Telemetry"] },
  { id: "p-solar", title: "HelioGrid 28 MWp", sector: "Energy", label: "Concept Design", image: IMG.solar, specs: ["Bifacial modules", "6-hr storage", "C&I ready"] },
];

// ---------- Leadership ----------
export const FOUNDER: Leader = {
  id: "favour",
  name: "Favour Ezeonyebuchi",
  role: "Executive Director",
  bio: "Favour Ezeonyebuchi founded Kosivira Golden Horizon Limited and serves as its Executive Director. She leads the company’s strategy and business development, with a focus on funding and partnerships that can bring its ideas into practice. Her background includes studies at Miva Open University and Yaba College of Technology, DevOps training through TS Academy, and Hedera business credentials. She also serves as a board director and secretary of the Out of the Box Initiative Foundation.",
  photo: FOUNDER_PORTRAIT,
};

// ---------- Timeline ----------
export const TIMELINE: TimelineEvent[] = [
  { id: "founding", year: "Founding", title: "Founded in Lagos, Nigeria", description: "Favour Ezeonyebuchi founded Kosivira Golden Horizon Limited in Nigeria.", verified: true },
  { id: "demos", year: "2026", title: "Public digital demonstrations", description: "KOSIVIRA published browser demonstrations for DetectAid, Connect and DrivePass.", verified: true },
  { id: "commercial", year: "Commercial focus", title: "Digital Services", description: "Establish a commercial foundation through practical digital work.", verified: false },
  { id: "industrial", year: "Long-term vision", title: "Research and industrial development", description: "Explore engineering, manufacturing, research and future industrial opportunities through responsible investment and partnerships.", verified: false },
];

// ---------- News ----------
export const NEWS: NewsArticle[] = [
  { id: "n1", title: "Kosivira Outlines Its Multi-Industry Corporate Vision", category: "Corporate Updates", excerpt: "KOSIVIRA’s long-term direction for engineering, technology and enterprise.", body: "Kosivira Golden Horizon Limited is a registered Nigerian company. Its strategy begins with digital services, product exploration and research, with future expansion across multiple industries.", image: IMG.hero },
  { id: "n2", title: "Kosivira Explores Future Renewable Energy Opportunities", category: "Energy", excerpt: "A strategic interest in solar generation and storage.", body: "Utility and commercial solar, storage and mini-grids are areas for future feasibility work. HelioGrid remains a concept.", image: IMG.solar },
  { id: "n3", title: "Kosivira Outlines Its Future Child Welfare Initiative", category: "Social Impact", excerpt: "Education, health, safeguarding and family welfare are long-term objectives.", body: "The proposed Kosivira Children’s Foundation would explore scholarships, health support, safeguarding and future community partnerships.", image: import.meta.env.BASE_URL + "newsroom-child-welfare.webp", illustrationAlt: "Children writing at desks in a classroom, with education and welfare icons" },
  { id: "n4", title: "Exploring Future Intermodal Logistics", category: "Logistics", excerpt: "A strategic interest in coordinating freight across road, rail and sea.", body: "The company plans to explore container haulage, warehousing and regional freight coordination as future opportunities.", image: IMG.logistics },
  { id: "n5", title: "Kosivira Water Pre-launch Planning", category: "Consumer", excerpt: "Sachet packaging is the initial planning priority.", body: "The project would assess water treatment, packaging and distribution requirements. Bottled water is a possible later expansion.", image: IMG.water },
  { id: "n6", title: "Introducing Kosivira Digital Services", category: "Corporate Updates", excerpt: "A commercial starting point for KOSIVIRA.", body: "Kosivira Digital Services welcomes enquiries about website development, management and tailored digital projects.", image: import.meta.env.BASE_URL + "newsroom-digital-services.webp", illustrationAlt: "A laptop displaying web development, cloud and branding service icons" },
  { id: "n7", title: "DetectAid and Accessible Engineering", category: "Engineering", excerpt: "An assistive wearable concept and test bench.", body: "DetectAid explores environmental awareness and navigation support for people with visual impairments through a wristwatch-style concept and companion audio device.", image: import.meta.env.BASE_URL + "newsroom-detectaid.webp", illustrationAlt: "An assistive wristwatch and earbuds beside tactile paving" },
  { id: "n8", title: "Kosivira Connect and Secure", category: "Technology", excerpt: "A demonstration of proposed device registration and ownership support.", body: "The browser demo illustrates QR and serial registration and possible recovery capabilities. Real device management would depend on supported hardware, permissions and manufacturer integrations.", image: import.meta.env.BASE_URL + "newsroom-connect-secure.webp", illustrationAlt: "A phone showing concept device registration beside a laptop with a security shield" },
  { id: "n9", title: "DrivePass and Blind Date Concept Updates", category: "Innovation", excerpt: "Two concepts for vehicle records and social connection.", body: "DrivePass demonstrates a fictional vehicle document experience. Blind Date explores avatar-based connection and optional identity reveal.", image: import.meta.env.BASE_URL + "newsroom-drivepass-blind-date.webp", illustrationAlt: "Two concept app screens for vehicle records and social discovery" },
  { id: "n10", title: "Engineering and Future Industrial Opportunities", category: "Industry", excerpt: "Future interests in infrastructure, manufacturing and intelligent mobility.", body: "Research interests include automation, electronics, accessibility, vehicle engineering and responsible industrial development.", image: import.meta.env.BASE_URL + "newsroom-industrial-opportunities.webp", illustrationAlt: "An industrial robotics concept with a robot arm and a person holding a tablet" },
  { id: "n11", title: "Sustainability and Responsible Enterprise", category: "Sustainability", excerpt: "Commitments to guide future development.", body: "KOSIVIRA aims to consider energy and water efficiency, circular materials, responsible packaging, accessibility and community welfare as its projects develop.", image: import.meta.env.BASE_URL + "newsroom-sustainability.webp", illustrationAlt: "Solar panels, a wind turbine, a seedling and a recycling bin" },
];

// ---------- i18n (UI chrome only) ----------
type Dict = Record<string, string>;
export const LANGS: { code: Lang; label: string }[] = [
  { code: "en", label: "English" },
  { code: "fr", label: "Français" },
  { code: "de", label: "Deutsch" },
  { code: "es", label: "Español" },
  { code: "pt", label: "Português" },
];

export const TRANSLATIONS: Record<Lang, Dict> = {
  en: {
    home: "Home", about: "About Us", businesses: "Our Businesses", products: "Future Products",
    leadership: "Leadership", partner: "Partner With Us", impact: "Social Impact",
    news: "News", contact: "Contact", heroKicker: "An Emerging Global Enterprise",
    heroTitle: "Building the Golden Horizon of Industry", heroSub: "Building a diversified future through engineering, technology, innovation and sustainable enterprise.",
    explore: "Explore Our Businesses", partnerCta: "Partner With Us", sectors: "Business Sectors",
    all: "All", details: "View Details", propose: "Propose Partnership in this Sector",
    close: "Close", futureProducts: "Future Products", verified: "Verified History",
    horizon: "Future Horizon", milestones: "Milestones", board: "Board of Directors",
    founderTitle: "Executive Director", discuss: "Discuss Funding or Partnership",
    concept: "CONCEPT DESIGN / PRE-PRODUCTION",
    services: "Services",
    innovation: "Innovation",
    industries: "Industries",
    exploreServices: "Explore Our Services",
    language: "Language",
    languageHint: "Changes site navigation and selected content.",
    businessVision: "One Vision. Multiple Industries.",
    businessIntro: "Advancing engineering, technology and enterprise through strategic development across multiple industries.",
    innovationHeading: "What We Are Building",
    brandSubtitle: "Engineering · Technology · Innovation · Enterprise",
    servicesStage: "Initial Commercial Focus",
    servicesIntro: "Practical digital solutions to establish, improve and manage your digital presence.",
    foundedIn: "Founded in",
    strategicAreas: "Areas of Strategic Interest",
    global: "Global",
    globalVision: "Vision",
    commitment: "Commitment",
    sustainability: "to Sustainability",
    startSimulation: "Simulate Corporate Video",
    stopSimulation: "Stop Simulation",
    illustration: "Illustration of our future industrial vision.",
    menu: "Menu",
  },
  fr: {
    home: "Accueil", about: "À propos", businesses: "Nos Activités", products: "Produits Futurs",
    leadership: "Direction", partner: "Devenir Partenaire", impact: "Impact Social",
    news: "Actualités", contact: "Contact", heroKicker: "Une entreprise mondiale émergente",
    heroTitle: "Bâtir l'Horizon Doré de l'Industrie", heroSub: "Bâtir un avenir diversifié grâce à l’ingénierie, à la technologie, à l’innovation et à l’entreprise durable.",
    explore: "Découvrir nos activités", partnerCta: "Devenir Partenaire", sectors: "Secteurs d'activité",
    all: "Tous", details: "Voir les détails", propose: "Proposer un partenariat dans ce secteur",
    close: "Fermer", futureProducts: "Produits futurs", verified: "Historique vérifié",
    horizon: "Horizon futur", milestones: "Jalons", board: "Conseil d'administration",
    founderTitle: "Directrice exécutive", discuss: "Discuter financement ou partenariat",
    concept: "CONCEPTION / AVANT-PRODUCTION",
    services: "Services",
    innovation: "Innovation",
    industries: "Industries",
    exploreServices: "Découvrir nos services",
    language: "Langue",
    languageHint: "Modifie la navigation et certains contenus.",
    businessVision: "Une vision. Plusieurs industries.",
    businessIntro: "Faire progresser l’ingénierie, la technologie et l’entreprise dans plusieurs secteurs.",
    innovationHeading: "Ce que nous développons",
    brandSubtitle: "Ingénierie · Technologie · Innovation · Entreprise",
    servicesStage: "Priorité commerciale initiale",
    servicesIntro: "Des solutions numériques pour créer, améliorer et gérer votre présence en ligne.",
    foundedIn: "Fondée à",
    strategicAreas: "Domaines d’intérêt stratégique",
    global: "Mondiale",
    globalVision: "Vision",
    commitment: "Engagement",
    sustainability: "pour la durabilité",
    startSimulation: "Simuler la vidéo",
    stopSimulation: "Arrêter la simulation",
    illustration: "Illustration de notre vision industrielle future.",
    menu: "Menu",
  },
  de: {
    home: "Startseite", about: "Über uns", businesses: "Unsere Bereiche", products: "Zukunftsprodukte",
    leadership: "Geschäftsleitung", partner: "Partner werden", impact: "Soziale Wirkung",
    news: "News", contact: "Kontakt", heroKicker: "Ein aufstrebendes globales Unternehmen",
    heroTitle: "Den goldenen Horizont der Industrie bauen", heroSub: "Eine vielfältige Zukunft durch Ingenieurwesen, Technologie, Innovation und nachhaltiges Unternehmertum gestalten.",
    explore: "Bereiche entdecken", partnerCta: "Partner werden", sectors: "Geschäftsbereiche",
    all: "Alle", details: "Details ansehen", propose: "Partnerschaft in diesem Sektor vorschlagen",
    close: "Schließen", futureProducts: "Zukunftsprodukte", verified: "Verifizierte Historie",
    horizon: "Zukunftshorizont", milestones: "Meilensteine", board: "Vorstand",
    founderTitle: "Geschäftsführerin", discuss: "Finanzierung oder Partnerschaft besprechen",
    concept: "KONZEPT / VORPRODUKTION",
    services: "Dienstleistungen",
    innovation: "Innovation",
    industries: "Branchen",
    exploreServices: "Unsere Leistungen entdecken",
    language: "Sprache",
    languageHint: "Ändert die Navigation und ausgewählte Inhalte.",
    businessVision: "Eine Vision. Viele Branchen.",
    businessIntro: "Wir fördern Ingenieurwesen, Technologie und Unternehmertum in mehreren Branchen.",
    innovationHeading: "Woran wir arbeiten",
    brandSubtitle: "Ingenieurwesen · Technologie · Innovation · Wirtschaft",
    servicesStage: "Erster Geschäftsschwerpunkt",
    servicesIntro: "Digitale Lösungen für Ihren Onlineauftritt.",
    foundedIn: "Gegründet in",
    strategicAreas: "Strategische Interessenfelder",
    global: "Global",
    globalVision: "Vision",
    commitment: "Engagement",
    sustainability: "für Nachhaltigkeit",
    startSimulation: "Unternehmensvideo simulieren",
    stopSimulation: "Simulation beenden",
    illustration: "Illustration unserer industriellen Zukunftsvision.",
    menu: "Menü",
  },
  es: {
    home: "Inicio", about: "Nosotros", businesses: "Nuestros Negocios", products: "Productos Futuros",
    leadership: "Dirección", partner: "Asóciate", impact: "Impacto Social",
    news: "Noticias", contact: "Contacto", heroKicker: "Una empresa global emergente",
    heroTitle: "Construyendo el Horizonte Dorado de la Industria", heroSub: "Construyendo un futuro diversificado mediante la ingeniería, la tecnología, la innovación y la actividad empresarial sostenible.",
    explore: "Explorar negocios", partnerCta: "Asóciate", sectors: "Sectores de negocio",
    all: "Todos", details: "Ver detalles", propose: "Proponer asociación en este sector",
    close: "Cerrar", futureProducts: "Productos futuros", verified: "Historia verificada",
    horizon: "Horizonte futuro", milestones: "Hitos", board: "Junta Directiva",
    founderTitle: "Directora ejecutiva", discuss: "Hablar de financiación o asociación",
    concept: "CONCEPTO / PREPRODUCCIÓN",
    services: "Servicios",
    innovation: "Innovación",
    industries: "Industrias",
    exploreServices: "Explorar nuestros servicios",
    language: "Idioma",
    languageHint: "Cambia la navegación y algunos contenidos.",
    businessVision: "Una visión. Múltiples industrias.",
    businessIntro: "Impulsamos la ingeniería, la tecnología y la empresa en varias industrias.",
    innovationHeading: "Lo que estamos desarrollando",
    brandSubtitle: "Ingeniería · Tecnología · Innovación · Empresa",
    servicesStage: "Enfoque comercial inicial",
    servicesIntro: "Soluciones digitales para crear, mejorar y gestionar su presencia digital.",
    foundedIn: "Fundada en",
    strategicAreas: "Áreas de interés estratégico",
    global: "Global",
    globalVision: "Visión",
    commitment: "Compromiso",
    sustainability: "con la sostenibilidad",
    startSimulation: "Simular vídeo corporativo",
    stopSimulation: "Detener simulación",
    illustration: "Ilustración de nuestra visión industrial futura.",
    menu: "Menú",
  },
  pt: {
    home: "Início", about: "Sobre nós", businesses: "Nossos Negócios", products: "Produtos Futuros",
    leadership: "Liderança", partner: "Seja Parceiro", impact: "Impacto Social",
    news: "Notícias", contact: "Contacto", heroKicker: "Uma empresa global emergente",
    heroTitle: "Construindo o Horizonte Dourado da Indústria", heroSub: "A construir um futuro diversificado através da engenharia, da tecnologia, da inovação e da atividade empresarial sustentável.",
    explore: "Explorar negócios", partnerCta: "Seja Parceiro", sectors: "Setores de negócio",
    all: "Todos", details: "Ver detalhes", propose: "Propor parceria neste setor",
    close: "Fechar", futureProducts: "Produtos futuros", verified: "Histórico verificado",
    horizon: "Horizonte futuro", milestones: "Marcos", board: "Conselho de Administração",
    founderTitle: "Diretora executiva", discuss: "Falar de financiamento ou parceria",
    concept: "CONCEITO / PRÉ-PRODUÇÃO",
    services: "Serviços",
    innovation: "Inovação",
    industries: "Indústrias",
    exploreServices: "Explorar os nossos serviços",
    language: "Idioma",
    languageHint: "Altera a navegação e alguns conteúdos.",
    businessVision: "Uma visão. Várias indústrias.",
    businessIntro: "Promovemos a engenharia, a tecnologia e a atividade empresarial em várias indústrias.",
    innovationHeading: "O que estamos a desenvolver",
    brandSubtitle: "Engenharia · Tecnologia · Inovação · Empresa",
    servicesStage: "Foco comercial inicial",
    servicesIntro: "Soluções digitais para criar, melhorar e gerir a sua presença digital.",
    foundedIn: "Fundada em",
    strategicAreas: "Áreas de interesse estratégico",
    global: "Global",
    globalVision: "Visão",
    commitment: "Compromisso",
    sustainability: "com a sustentabilidade",
    startSimulation: "Simular vídeo corporativo",
    stopSimulation: "Parar simulação",
    illustration: "Ilustração da nossa visão industrial futura.",
    menu: "Menu",
  },
};

// ---------- Language context + useT hook ----------
export interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
}

export const LanguageContext = createContext<LangCtx>({
  lang: "en",
  setLang: () => {},
  t: (k) => k,
});

export function useT(): LangCtx {
  return useContext(LanguageContext);
}
