export const projectsMetadata = {
  title: "Projects",
  description:
    "Explore Orbinex IT’s design concepts for a finance dashboard and a furniture store.",
};

export const projectsHero = {
  label: "Selected projects",
  title: "Everyday tasks.",
  accent: "Better tools.",
  intro:
    "Explore two design concepts from Orbinex IT. See how a business owner tracks cash flow and how a shopper finds the right chair.",
  contact: { label: "Start a project", href: "/contact" },
  services: { label: "Our services", href: "/services" },
  selector: "Preview a project",
  items: [
    {
      id: "ledger",
      name: "Ledger",
      category: "Finance dashboard",
      label: "Net income",
      value: "$12,480",
      period: "Last 6 months",
      months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
      bars: [30, 54, 41, 72, 56, 92],
      note: "Invoices paid",
      count: "24 / 28",
    },
    {
      id: "studio",
      name: "Studio",
      category: "Furniture store",
      label: "Lounge chair",
      value: "No. 04",
      note: "Olive linen",
      count: "78 × 82 cm",
    },
  ],
} as const;
