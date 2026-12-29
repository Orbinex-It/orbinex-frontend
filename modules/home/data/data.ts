import { servicesOverview } from "@/modules/services/data/services";
import { pages } from "@/modules/site/data/navigation";
export const hero = {
  title: "WE BUILD",
  accent: "SOFTWARE",
  description:
    "Orbinex IT designs and builds websites, mobile apps and custom software for the way your business works.",
  primary: "Start a project",
  secondary: "Explore services",
  contact: pages.contact.href,
  services: pages.services.href,
  project: {
    title: "Orbit One",
    caption: "Concept · Mobile design",
    href: pages.projects.href,
  },
  photos: {
    outer: "/images/hero/outer.png",
    inner: "/images/hero/inner.png",
    center: "/images/hero/center.png",
    right: "/images/hero/right.png",
    "far-right": "/images/hero/far-right.png",
  },
};
export const featured = {
  label: "Featured work",
  orderProgress: "03 / 04",
  viewCount: "03",
  title: "From checkout to doorstep",
  button: "View all projects",
  question: "Where’s my order?",
  description:
    "ParcelFlow is an Orbinex IT design concept for online stores. See how a single order moves from the shop to the courier and on to the customer.",
  project: "ParcelFlow",
  type: "Product concept",
  status: "Sample order · Out for delivery",
  heading: "Which orders need attention?",
  dashboard: "Merchant dashboard",
  platform: "Web application",
  route: "Live route view",
  tracking: "Customer tracking page",
  views: "Connected views",
  contactButton: "Discuss your project",
  answer:
    "Give shoppers one link to see where their parcel is, who’s delivering it and when to expect it.",
  dashboardCopy:
    "Spot late pickups and failed deliveries before customers have to ask.",
  projects: pages.projects.href,
  contact: pages.contact.href,
};
export const services = {
  button: "Talk to our experts",
  label: "What we do",
  title: "Our services",
  items: servicesOverview.items.map(({ title, icon, summary }) => ({
    title,
    icon,
    description: summary,
  })),
  themes: [
    ["CodeXml", "Web", "Frontend & backend", "#eb420a"],
    ["Smartphone", "Mobile", "iOS & Android", "#4960d8"],
    ["Workflow", "Integration", "APIs & connected systems", "#008578"],
    ["PenTool", "Design", "Research & prototyping", "#9638bf"],
    ["ShoppingBag", "Commerce", "Storefronts & checkout", "#267445"],
    ["BrainCircuit", "Automation", "AI & workflows", "#cb4906"],
  ] as const,
  contact: pages.contact.href,
};
export const process = {
  label: "Our process",
  title: "How we ",
  accent: "work",
  description:
    "Follow an Orbinex IT project from the first conversation to the first customer and beyond.",
  step: "Step 0",
  steps: [
    {
      icon: "Search",
      title: "Explore",
      summary: "We learn how your customers work and where they get stuck.",
      detail:
        "We walk through a real customer task with your team and agree on the problem the first release should solve.",
    },
    {
      icon: "ClipboardList",
      title: "Set priorities",
      summary:
        "We choose the essential features and map out the first release.",
      detail:
        "You get a project plan with milestones, cost estimates and a clear list of what can wait until the next release.",
    },
    {
      icon: "PenLine",
      title: "Prototype",
      summary:
        "We turn key screens into a prototype you can try on any device.",
      detail:
        "You click through the main tasks on mobile and desktop. We revise the screens together before writing production code.",
    },
    {
      icon: "CodeXml",
      title: "Build & test",
      summary:
        "We build in small releases and test each feature as it takes shape.",
      detail:
        "We connect your tools, test the main workflows and share a working preview so your team can give feedback.",
    },
    {
      icon: "Rocket",
      title: "Launch & refine",
      summary:
        "We go live, monitor performance and plan the next improvements.",
      detail:
        "We deploy your product, show your team how to run it and use feedback from the first customers to guide updates.",
    },
  ] as const,
};
export const industriesContent = {
  label: "Industries we serve",
  title: "Software built for",
  accent: "how your industry",
  end: "works",
  description:
    "From clinic bookings to factory orders, Orbinex IT builds tools around the way your team works.",
  industries: [
    {
      icon: "Landmark",
      title: "FinTech",
      text: "Payment portals and tools for reconciling transactions.",
    },
    {
      icon: "HeartPulse",
      title: "Healthcare",
      text: "Patient portals, appointment booking and reminders.",
    },
    {
      icon: "ShoppingCart",
      title: "E-Commerce",
      text: "Online stores with checkout and order tracking.",
    },
    {
      icon: "Car",
      title: "Automotive",
      text: "Vehicle listings and service booking systems.",
    },
    {
      icon: "GraduationCap",
      title: "Education",
      text: "Online classrooms and student progress reports.",
    },
    {
      icon: "House",
      title: "Real Estate",
      text: "Property searches, virtual tours and viewing requests.",
    },
    {
      icon: "ConciergeBell",
      title: "Hospitality",
      text: "Room reservations and guest check-in tools.",
    },
    {
      icon: "Shirt",
      title: "RMG & Apparel",
      text: "Production schedules and garment order tracking.",
    },
    {
      icon: "Pill",
      title: "Pharmacy",
      text: "Stock monitoring, expiry alerts and refill requests.",
    },
    {
      icon: "Plane",
      title: "Aviation",
      text: "Crew scheduling and flight operations dashboards.",
    },
    {
      icon: "MonitorCog",
      title: "Technology",
      text: "SaaS dashboards, developer tools and API integrations.",
    },
    {
      icon: "Layers",
      title: "More Industries",
      text: "Tell us what your team needs to get done.",
      href: pages.contact.href,
    },
  ] as const,
};
export const workTogether = {
  label: "Let’s work together",
  title: "Bring your idea to life",
  accent: "with Orbinex IT",
  button: "Start a project",
  description:
    "Tell us what you want to build and who it’s for. We’ll help you plan the first release, design the experience and launch your website or app.",
  showStats: false,
  highlights: [
    { value: 50, label: "Projects Completed" },
    { value: 35, label: "Happy Clients" },
    { value: 3, label: "Awards" },
    { value: 5, label: "Years of Experience" },
  ] as const,
  contact: pages.contact.href,
};
