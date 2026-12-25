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

export const featuredProjects = {
  label: "Featured projects",
  title: "A closer look",
  accent: "at the work.",
  intro:
    "Two product concepts, each built around a decision someone needs to make.",
  stack: "Proposed stack",
  open: "View case study",
  close: "Close case study",
  challenge: "The challenge",
  solution: "Design approach",
  test: "What to test",
  items: [
    {
      ...projectsHero.items[0],
      summary:
        "A cash flow dashboard that puts unpaid invoices next to monthly income.",
      tools: ["Next.js", "TypeScript", "PostgreSQL"],
      challenge:
        "A business owner needs to know whether a slow month reflects fewer sales or late payments.",
      solution:
        "Keep the income trend in view and pair it with a payment breakdown. Selecting a month would narrow the invoice list to the same period.",
      test: "Can the owner identify the outstanding invoices without opening a spreadsheet?",
      outstanding: "Outstanding",
      balance: "4 invoices",
    },
    {
      ...projectsHero.items[1],
      summary:
        "A furniture shop where buyers can check the fit and compare finishes on one screen.",
      tools: ["Next.js", "Tailwind CSS", "Shopify"],
      challenge:
        "A shopper likes a chair but needs to know whether it fits a small room and matches the existing furniture.",
      solution:
        "Place dimensions beside the chair and pair each colour swatch with a fabric name. Keep the chosen finish visible when the item is saved.",
      test: "Can a shopper choose olive linen and confirm the chair’s dimensions on a phone?",
      collection: "The lounge collection",
    },
  ],
} as const;

export const allProjects = {
  label: "All projects",
  title: "Explore our",
  accent: "work.",
  all: "All",
  filter: "Filter projects by category",
  count: "concepts",
  single: "concept",
  more: "Project details",
  less: "Close details",
  items: [
    {
      name: "Ledger",
      slug: "ledger",
      challenge: featuredProjects.items[0].challenge,
      solution: featuredProjects.items[0].solution,
      test: featuredProjects.items[0].test,
      category: "Custom Software",
      kind: "bars",
      color: "#ffb282",
      ink: "#261913",
      metric: "$12,480",
      label: "Net income",
      description:
        "Compare monthly income and spot overdue invoices from one dashboard.",
      stack: featuredProjects.items[0].tools,
    },
    {
      name: "Tempo",
      slug: "tempo",
      challenge: "A walker needs to check progress at a glance, even outdoors.",
      solution:
        "Pair a progress ring with a large step count. Keep the daily target visible without opening another screen.",
      test: "Can someone tell how far they are from their goal without relying on color?",
      category: "Mobile Apps",
      kind: "ring",
      color: "#b9b7ff",
      ink: "#302164",
      metric: "7,840",
      label: "Steps today",
      description:
        "Check daily activity and see how close you are to your walking goal.",
      stack: ["Flutter", "Firebase"],
    },
    {
      name: "Studio",
      slug: "studio",
      challenge: featuredProjects.items[1].challenge,
      solution: featuredProjects.items[1].solution,
      test: featuredProjects.items[1].test,
      category: "E-Commerce",
      kind: "shop",
      color: "#c5d4ae",
      ink: "#223927",
      metric: "$249",
      label: "Olive lounge chair",
      description:
        "Compare finishes, check prices and save furniture for a room.",
      stack: featuredProjects.items[1].tools,
    },
    {
      name: "Waypoint",
      slug: "waypoint",
      challenge:
        "Travelers lose track of departure times while comparing routes.",
      solution:
        "Group trips by day and keep both cities visible as travelers compare times and fares.",
      test: "Can a traveler change the date without losing the selected route?",
      category: "Web Development",
      kind: "route",
      color: "#acdcf6",
      ink: "#073c55",
      metric: "Dhaka → Sylhet",
      label: "Plan your trip",
      description:
        "Compare departures and build a day-by-day itinerary for your trip.",
      stack: ["Next.js", "TypeScript"],
    },
    {
      name: "Forma",
      slug: "forma",
      challenge:
        "Different teams use slightly different type sizes for the same article heading.",
      solution:
        "Pair each type style with a real headline and its design token so designers and developers share a reference.",
      test: "Can two editors independently select the same style for a feature story?",
      category: "UI/UX Design",
      kind: "type",
      color: "#ffc3d1",
      ink: "#60142c",
      metric: "Aa",
      label: "Type & palette",
      description:
        "A shared library of type styles, colors and controls for a publishing team.",
      stack: ["Figma", "Design tokens"],
    },
    {
      name: "Flowdesk",
      slug: "flowdesk",
      challenge:
        "A lead needs to find blocked work without opening every task.",
      solution:
        "Group tasks by status and show the owner and blocker on each card. Keep the sprint name visible while filtering.",
      test: "Can a lead spot a blocked task and identify who owns it?",
      category: "Custom Software",
      kind: "tasks",
      color: "#f7da79",
      ink: "#372907",
      metric: "Sprint 04",
      label: "Team workspace",
      description:
        "Assign tasks, review progress and track blockers across a sprint.",
      stack: ["React", "Node.js"],
    },
  ],
} as const;

export const projectDetails = {
  back: "All projects",
  concept: "Design concept",
  overview: "Project overview",
  next: "Next project",
  contact: "Discuss a similar project",
  contactHref: "/contact",
  live: "Visit website",
};

export const projectsCTA = {
  label: "Let’s work together",
  title: "What should we",
  accent: "build next?",
  description:
    "Tell us who your product is for and what they need to do. We’ll help you decide what to build first.",
  action: "Start a project",
  href: "/contact",
  email: "orbinexit19@gmail.com",
} as const;
