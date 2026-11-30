import type { BusinessArea, Category, Stage } from "@/types";

// ---------- Brand constants ----------
export const BRAND_NAME = "Kosivira Golden Horizon";
export const LEGAL_NAME = "Kosivira Golden Horizon Limited";
export const BRAND_SHORT = "Kosivira";
export const CONTACT_EMAIL = "Kosivira.future@gmail.com";
export const CONTACT_PHONES = [
  { label: "+234 903 671 6230", href: "tel:+2349036716230" },
  { label: "+234 708 303 9437", href: "tel:+2347083039437" },
];
export const WHATSAPP_LINK = "https://wa.me/2347048156422?text=Hello%20KOSIVIRA%2C%20I%20would%20like%20to%20enquire%20about%20your%20services";
export const HEADQUARTERS = "Lagos, Nigeria";
export const FOUNDER_PORTRAIT = `${import.meta.env.BASE_URL}favour-leadership.jpg`;

// ---------- Imagery ----------
export const IMG = {
  hero: import.meta.env.BASE_URL + "kosivira-industrial-vision.webp",
  water: "https://dala-prod-public-storage.s3.eu-west-1.amazonaws.com/generated-images/6f482be6-38ae-40f5-8ef7-ec5f39668f1c/water-plant-1ba571fe-1794216060438.webp",
  construction: "https://dala-prod-public-storage.s3.eu-west-1.amazonaws.com/generated-images/6f482be6-38ae-40f5-8ef7-ec5f39668f1c/construction-b0567df4-1794216060724.webp",
  solar: "https://dala-prod-public-storage.s3.eu-west-1.amazonaws.com/generated-images/6f482be6-38ae-40f5-8ef7-ec5f39668f1c/solar-energy-bb24a96b-1794216060100.webp",
  logistics: "https://dala-prod-public-storage.s3.eu-west-1.amazonaws.com/generated-images/6f482be6-38ae-40f5-8ef7-ec5f39668f1c/logistics-fleet-2dd72ab5-1794216060771.webp",
  furniture: "https://dala-prod-public-storage.s3.eu-west-1.amazonaws.com/generated-images/6f482be6-38ae-40f5-8ef7-ec5f39668f1c/furniture-showroom-27edb5ce-1794216063291.webp",
  agritech: "https://dala-prod-public-storage.s3.eu-west-1.amazonaws.com/generated-images/6f482be6-38ae-40f5-8ef7-ec5f39668f1c/agritech-017e9a1b-1794216064191.webp",
  aviation: "https://dala-prod-public-storage.s3.eu-west-1.amazonaws.com/generated-images/6f482be6-38ae-40f5-8ef7-ec5f39668f1c/aviation-cargo-cd568bd2-1794216064117.webp",
};
export const HERO_IMAGE = IMG.hero;

export const CATEGORIES: Category[] = [
  "Industry & Infrastructure",
  "Energy & Agritech",
  "Consumer & Hospitality",
  "Logistics & Aviation",
  "Social Impact & Welfare",
  "Technology, Research & Engineering",
];

export const STAGES: Stage[] = [
  "Strategic Priority",
  "Future Venture",
  "Pre-launch Planning",
  "Research & Exploration",
  "Concept",
  "Long-term Vision",
];

// ---------- Over 20 Business Sectors ----------
export const BUSINESS_AREAS: BusinessArea[] = [
  { id: "kosivira-tech", title: "Kosivira Tech", category: "Technology, Research & Engineering", stage: "Research & Exploration", icon: "Cpu", image: import.meta.env.BASE_URL + "kosivira-tech-studio.png", summary: "Technology research, assistive design, software and experimental products.", detail: "Explores software, AI, accessibility, product design and prototype testing.", outlook: "DetectAid wearable concept and browser demonstrations." },
  { id: "water", title: "Kosivira Water", category: "Industry & Infrastructure", stage: "Pre-launch Planning", icon: "Drop", image: IMG.water, summary: "Sachet water pre-launch planning, with bottled water as a future expansion.", detail: "The plan covers treatment, packaging and distribution. Manufacturing and regulatory approval are future dependencies.", outlook: "Evaluate sachet packaging, water quality and distribution before considering bottled water." },
  { id: "construction", title: "Heavy Civil & Infrastructure", category: "Industry & Infrastructure", stage: "Strategic Priority", icon: "Buildings", image: IMG.construction, summary: "Future roads, bridges, drainage, estates and public works.", detail: "Explore civil engineering, surveying and project controls for future infrastructure.", outlook: "Study integrated stormwater design for a proposed arterial corridor." },
  { id: "epoxy", title: "Industrial Epoxy Flooring", category: "Industry & Infrastructure", stage: "Future Venture", icon: "PaintBucket", image: import.meta.env.BASE_URL + "industries/epoxy.webp", summary: "Proposed industrial, commercial and residential resin flooring.", detail: "Kosivira Epoxy would explore warehouse, factory and decorative flooring, protective coatings and anti-static or specialist surfaces.", outlook: "Assess resin systems for heavy-duty and cold-chain environments.", ventures: [{ name: "Kosivira Epoxy" }] },
  { id: "automotive", title: "Automotive, Fleet & Repairs", category: "Logistics & Aviation", stage: "Future Venture", icon: "Car", image: import.meta.env.BASE_URL + "industries/automotive.webp", summary: "Future vehicle sales, fleet management, servicing and repairs.", detail: "Kosivira Automotive would explore imports, new and used dealerships, diagnostics, leasing, vehicle engineering, EV research and future manufacturing.", outlook: "Kosivira AutoParts would cover parts and accessory imports, inventory and warehousing, wholesale and retail supply to workshops and dealers, and eventual component manufacturing.", ventures: [{ name: "Kosivira Automotive" }, { name: "Kosivira AutoParts", image: import.meta.env.BASE_URL + "industries/autoparts.webp" }] },
  { id: "agritech", title: "Agritech & Mechanized Farming", category: "Energy & Agritech", stage: "Strategic Priority", icon: "Sun", image: IMG.agritech, summary: "Precision agriculture and mechanized farming opportunities.", detail: "Explore farm equipment, contract farming, irrigation, drone scouting and mechanization.", outlook: "Assess cooperative access to machinery and precision inputs." },
  { id: "logistics", title: "Intermodal Logistics", category: "Logistics & Aviation", stage: "Strategic Priority", icon: "Truck", image: IMG.logistics, summary: "Future freight coordination across road, rail and sea.", detail: "Explore container haulage, bonded warehousing, distribution and coordinated freight planning.", outlook: "Study how an intermodal control platform could support regional corridors." },
  { id: "furniture", title: "Architectural Furniture", category: "Consumer & Hospitality", stage: "Concept", icon: "Armchair", image: IMG.furniture, summary: "Future commercial, residential and hospitality furniture.", detail: "Explore bespoke joinery, upholstery, interior fit-outs and future retail collections.", outlook: "Develop furniture concepts for hospitality and residential interiors." },
  { id: "fasteners", title: "Screws, Fasteners & Hardware", category: "Industry & Infrastructure", stage: "Concept", icon: "Nut", image: IMG.construction, summary: "Future bolts, anchors and precision industrial hardware.", detail: "Explore cold-heading, finishing and component design for construction and automotive use.", outlook: "Study structural anchors for demanding infrastructure applications." },
  { id: "hospitality", title: "Premium Hospitality & Lodging", category: "Consumer & Hospitality", stage: "Future Venture", icon: "Bed", image: IMG.furniture, summary: "Future hotels, serviced apartments and conference venues.", detail: "Explore business lodging, extended stays, resorts and events.", outlook: "Assess what a city-centre business hotel could offer." },
  { id: "aviation", title: "Commercial & Cargo Aviation", category: "Logistics & Aviation", stage: "Long-term Vision", icon: "Airplane", image: IMG.aviation, summary: "Long-term air cargo and passenger connectivity opportunities.", detail: "Explore regional routes, ground handling and maintenance capabilities subject to feasibility and regulatory requirements.", outlook: "Study regional air freight for perishable goods." },
  { id: "children", title: "Children's Foundation & Welfare", category: "Social Impact & Welfare", stage: "Strategic Priority", icon: "Baby", image: import.meta.env.BASE_URL + "industries/children.webp", summary: "Proposed education, safeguarding, health and family welfare initiatives.", detail: "The proposed Kosivira Children’s Foundation would explore scholarships, educational opportunity, healthcare support and community partnerships.", outlook: "Consider future welfare facilities and family support as resources and safeguards allow." },
  { id: "solar", title: "Renewable Solar & Clean Power", category: "Energy & Agritech", stage: "Strategic Priority", icon: "Sun", image: IMG.solar, summary: "Future solar generation and energy-storage opportunities.", detail: "Explore utility and commercial solar, battery storage, mini-grids and rooftop systems.", outlook: "HelioGrid is a concept for future renewable infrastructure." },
  { id: "marine", title: "Marine Shipping & Maritime", category: "Logistics & Aviation", stage: "Long-term Vision", icon: "Globe", image: import.meta.env.BASE_URL + "industries/marine.webp", summary: "Long-term coastal shipping and maritime logistics opportunities.", detail: "Explore feeder shipping, terminal services and regional port coordination.", outlook: "Assess coastal links as an option for regional trade." },
  { id: "pharma", title: "Pharma & Healthcare Distribution", category: "Social Impact & Welfare", stage: "Future Venture", icon: "Pill", image: import.meta.env.BASE_URL + "industries/pharma.webp", summary: "Future healthcare supply and cold-chain distribution.", detail: "Explore distribution for hospitals, pharmacies and public health, subject to licensing and quality requirements.", outlook: "Study cold-chain access for underserved clinics." },
  { id: "textile", title: "Industrial Textile & Apparel", category: "Consumer & Hospitality", stage: "Concept", icon: "TShirt", image: import.meta.env.BASE_URL + "industries/textile.webp", summary: "Future textile production, workwear and branded apparel.", detail: "Kosivira Fashion would explore clothing, footwear, accessories, retail and branded collections alongside future spinning, knitting and garment production.", outlook: "Assess future uniform and consumer apparel collections.", ventures: [{ name: "Kosivira Fashion" }] },
  { id: "realestate", title: "Real Estate & Urban Development", category: "Industry & Infrastructure", stage: "Future Venture", icon: "House", image: IMG.construction, summary: "Future mixed-use neighbourhoods and urban development.", detail: "Explore affordable housing, commercial parks and integrated utilities.", outlook: "Study mixed-use communities with access to education and health services." },
  { id: "waste", title: "Waste & Circular Recycling", category: "Energy & Agritech", stage: "Concept", icon: "Recycle", image: import.meta.env.BASE_URL + "industries/waste.webp", summary: "Future collection, sorting, recycling and material recovery.", detail: "Explore industrial and municipal waste sorting, plastics recycling and circular-economy partnerships.", outlook: "Study opportunities to reuse recovered material in future manufacturing." },
  { id: "mining", title: "Mining & Mineral Processing", category: "Industry & Infrastructure", stage: "Long-term Vision", icon: "Coins", image: import.meta.env.BASE_URL + "industries/mining.webp", summary: "Long-term responsible mineral extraction and processing.", detail: "Explore industrial mineral beneficiation and downstream material supply, subject to applicable approvals.", outlook: "Study local processing opportunities for construction materials." },
  { id: "telecom", title: "Digital Telecom & Cloud", category: "Industry & Infrastructure", stage: "Future Venture", icon: "Cloud", image: import.meta.env.BASE_URL + "industries/telecom.webp", summary: "Future digital connectivity, data centres and cloud infrastructure.", detail: "Explore fibre, wireless access and cloud services for enterprise and public-sector needs.", outlook: "Assess edge infrastructure use cases for future logistics systems." },
  { id: "education", title: "Education & Vocational Academy", category: "Social Impact & Welfare", stage: "Strategic Priority", icon: "GraduationCap", image: import.meta.env.BASE_URL + "industries/education.webp", summary: "Future technical, vocational and educational opportunities.", detail: "Kosivira School would explore primary, secondary, technical and vocational education, EdTech and engineering academies.", outlook: "Study scholarships and training in welding, agronomy, digital skills and renewable energy.", ventures: [{ name: "Kosivira School" }] },
  { id: "architecture", title: "Architecture", category: "Industry & Infrastructure", stage: "Future Venture", icon: "Buildings", image: IMG.construction, summary: "Future architecture and built-environment design.", detail: "Explore architectural concepts, inclusive design and coordination with future construction initiatives.", outlook: "Study climate-conscious residential and commercial design." },
  { id: "retail", title: "Kosivira Retail", category: "Consumer & Hospitality", stage: "Future Venture", icon: "House", image: import.meta.env.BASE_URL + "industries/retail.webp", summary: "Future consumer commerce and distribution.", detail: "Explore retail shops, supermarkets, e-commerce, wholesale and commercial distribution.", outlook: "Assess consumer goods and future shopping outlet formats." },
];

export const PARTNERSHIP_TYPES = [
  "Non-dilutive funding", "Grants", "Research collaboration", "Technology partnership",
  "Commercial partnership", "Supplier", "Distributor", "Manufacturing partnership",
  "Product development support", "Institutional collaboration", "Philanthropic organization",
  "Future industrial development", "Business service enquiry", "General business enquiry",
];

export const SOCIALS = [
  { name: "LinkedIn", icon: "LinkedinLogo", url: "https://www.linkedin.com/company/kosivira/" },
  { name: "Instagram", icon: "InstagramLogo", url: "https://www.instagram.com/officialkosivira" },
  { name: "X", icon: "XLogo", url: "https://x.com/kosivira" },
  { name: "Facebook", icon: "FacebookLogo", url: "https://www.facebook.com/share/18rVoDh5v7/" },
];
