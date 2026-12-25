export const servicesMetadata = {
  title: "Services",
  description:
    "Explore web design, mobile development and software integration services from Orbinex IT.",
};

export const servicesHero = {
  label: "Our services",
  title: "Software that fits",
  highlight: "how you work.",
  description:
    "Orbinex IT designs websites, builds mobile apps and connects the tools your team uses every day. Tell us where work slows down and we’ll help you decide what to build first.",
  primary: { label: "Discuss Your Project", href: "/contact" },
  secondary: { label: "Explore Our Work", href: "/projects" },
  demo: {
    label: "Interactive demo",
    title: "Order automation",
    hint: "Select a step to see what happens.",
    groupLabel: "Order steps",
    steps: [
      {
        icon: "ShoppingBag",
        name: "Order received",
        detail:
          "The store records the order and sends the customer a confirmation.",
      },
      {
        icon: "PackageCheck",
        name: "Ready to ship",
        detail:
          "Your stock count updates and the packing team gets a pick list.",
      },
      {
        icon: "Truck",
        name: "Out for delivery",
        detail:
          "The courier shares a tracking link with the customer automatically.",
      },
    ],
  },
} as const;

type Client = { name: string; logo: string };

// Add approved logos from public/images/services/clients here.
// Example: { name: "Client name", logo: "/images/services/clients/client.svg" }
export const servicesTrustedBy = {
  title: "Trusted by",
  previewLabel: "Design preview · Sample logos only",
  clients: [] as Client[],
  samples: [
    "Foldwell",
    "Northlane",
    "Circa",
    "Stackfield",
    "Asterly",
    "Wavelink",
  ],
};

export const servicesOverview = {
  label: "Our services",
  title: "What do you want",
  accent: "to build?",
  intro:
    "Explore each service to see what’s included and how it could work for your business.",
  link: "View details",
  back: "All services",
  scope: "What we can deliver",
  example: "Example project",
  contact: { label: "Discuss your project", href: "/contact" },
  items: [
    {
      slug: "web-development",
      icon: "web",
      title: "Web Development",
      summary:
        "Give visitors a clear path from finding your business to booking a call or requesting a quote.",
      deliverables: [
        "Responsive pages for desktop and mobile",
        "A content editor for your team",
        "Enquiry forms connected to your inbox",
      ],
      example:
        "A construction firm can publish recent projects and collect quote requests with a budget, location and preferred start date.",
    },
    {
      slug: "mobile-apps",
      icon: "mobile",
      title: "Mobile App Development",
      summary:
        "Let customers book, track and manage services from an iOS or Android app.",
      deliverables: [
        "A clickable prototype of the main screens",
        "Account access and push notifications",
        "Device testing and store submission support",
      ],
      example:
        "A clinic can let patients book appointments, receive reminders and reschedule without calling reception.",
    },
    {
      slug: "software-integration",
      icon: "systems",
      title: "Custom Software & Integration",
      summary:
        "Connect the tools your team uses so staff can stop copying the same information between systems.",
      deliverables: [
        "A map of your current workflow",
        "An internal dashboard with role-based access",
        "API connections with error reporting",
      ],
      example:
        "A distributor can send confirmed orders from its sales dashboard to accounting and flag missing invoice details for review.",
    },
    {
      slug: "ui-ux-design",
      icon: "design",
      title: "UI/UX Design",
      summary:
        "Find where users get stuck and test a clearer flow before investing in development.",
      deliverables: [
        "User journeys and wireframes",
        "Interactive prototypes for usability testing",
        "Reusable components and developer handoff notes",
      ],
      example:
        "A subscription service can test a shorter signup flow that shows pricing before asking for payment details.",
    },
    {
      slug: "e-commerce",
      icon: "shop",
      title: "E-Commerce Development",
      summary:
        "Bring product browsing, checkout and order management together in one online store.",
      deliverables: [
        "Product pages with search and filters",
        "Payment and shipping integrations",
        "Inventory updates and order tracking",
      ],
      example:
        "A clothing shop can track stock by size and colour, show delivery fees at checkout and notify shoppers when orders ship.",
    },
    {
      slug: "ai-automation",
      icon: "ai",
      title: "AI & Automation",
      summary:
        "Route repetitive requests and draft replies while keeping your team in control of important decisions.",
      deliverables: [
        "A review of tasks suitable for automation",
        "An assistant connected to approved documents",
        "Human review and escalation rules",
      ],
      example:
        "A support team can sort tickets by topic, draft answers from its help centre and send refund requests to a manager.",
    },
  ],
} as const;

export const servicesWhyChooseUs = {
  label: "Why choose Orbinex IT?",
  title: "Your project,",
  accent: "in plain sight.",
  intro:
    "Know what’s included, try the work as it takes shape and see what your team will need after launch.",
  action: { label: "Discuss your project", href: "/contact" },
  items: [
    {
      icon: "scope",
      title: "Agree on the scope before we start",
      body: "We put the first release in writing. For an online shop, that might mean checkout and order tracking now, with loyalty points saved for later.",
      takeaway: "A feature list, an estimate and a timeline",
    },
    {
      icon: "review",
      title: "Try the product as we build it",
      body: "You can walk through a prototype, then try working features at each milestone. If a customer gets stuck during checkout, we can adjust the flow before launch.",
      takeaway: "Working demos and a record of your feedback",
    },
    {
      icon: "changes",
      title: "See the cost of a change",
      body: "If you want to add a payment method halfway through development, we explain how it affects the budget and delivery date. You decide whether to include it.",
      takeaway: "A revised estimate for your approval",
    },
    {
      icon: "handover",
      title: "Take control after launch",
      body: "We walk your team through everyday tasks, from updating products to checking orders. We also agree on who handles fixes and future updates.",
      takeaway: "A handover guide and clear support responsibilities",
    },
  ],
} as const;

export const servicesFeaturedProjects = {
  label: "Featured projects",
  title: "Two ideas,",
  accent: "two prototypes.",
  all: { label: "All projects", href: "/projects" },
  view: "View project",
  stackLabel: "Proposed stack",
  items: [
    {
      kind: "finance",
      name: "Ledger",
      category: "Finance dashboard · Concept",
      href: "/projects#ledger",
      description:
        "Compare income and expenses at a glance, then open the invoices behind each month’s totals.",
      stack: ["Next.js", "TypeScript", "PostgreSQL"],
      preview: {
        label: "Net income",
        value: "$12,480",
        period: "Last 6 months",
        bars: [36, 54, 42, 70, 62, 95],
      },
    },
    {
      kind: "store",
      name: "Studio",
      category: "Furniture store · Concept",
      href: "/projects#studio",
      description:
        "Check a chair’s dimensions, compare fabric colours and save a favourite finish before ordering.",
      stack: ["Next.js", "Tailwind CSS", "Shopify"],
      preview: {
        label: "Lounge chair",
        value: "No. 04",
        finish: "Olive linen",
      },
    },
  ],
} as const;

export const servicesTechnologies = {
  label: "Technologies we use",
  title: "Our technology",
  accent: "stack.",
  intro:
    "Explore the tools behind our websites, mobile apps and business software.",
  planet: "/hero-orbit-orange.png",
  logoPath: "/tech/",
  all: "All",
  filterLabel: "Filter technologies by category",
  pause: "Pause orbit",
  play: "Play orbit",
  groups: [
    {
      name: "Frontend",
      items: [
        ["react", "React"],
        ["nextjs", "Next.js"],
        ["typescript", "TypeScript"],
        ["javascript", "JavaScript"],
      ],
    },
    {
      name: "Backend",
      items: [
        ["nodejs", "Node.js"],
        ["python", "Python"],
        ["laravel", "Laravel"],
      ],
    },
    { name: "Mobile", items: [["flutter", "Flutter"]] },
    {
      name: "Database",
      items: [
        ["mongodb", "MongoDB"],
        ["postgresql", "PostgreSQL"],
        ["mysql", "MySQL"],
        ["redis", "Redis"],
      ],
    },
    {
      name: "DevOps",
      items: [
        ["docker", "Docker"],
        ["git", "Git"],
      ],
    },
  ],
} as const;

export const servicesProcess = {
  label: "Working process",
  title: "From first call",
  accent: "to launch.",
  intro:
    "Choose a step to see what we do, where you weigh in and what you take away.",
  step: "Step",
  review: "Your role",
  output: "What you get",
  previous: "Previous step",
  next: "Next step",
  steps: [
    {
      icon: "talk",
      name: "Discover",
      title: "Define the problem",
      body: "We walk through the task your customers or staff find difficult and identify what a better experience would look like.",
      review: "Show us your current workflow and the biggest obstacle.",
      output: "A project brief with a clear goal and success criteria.",
    },
    {
      icon: "plan",
      name: "Plan",
      title: "Agree on the first release",
      body: "We separate essential features from later improvements and outline how each choice affects cost and delivery.",
      review: "Confirm the priorities, budget and timeline.",
      output: "A written scope, cost estimate and milestone plan.",
    },
    {
      icon: "design",
      name: "Design",
      title: "Try the flow before we build",
      body: "We turn the key screens into a clickable prototype so you can test a real task, such as booking an appointment.",
      review: "Walk through the prototype and flag confusing steps.",
      output: "A revised prototype and approved screen designs.",
    },
    {
      icon: "code",
      name: "Build",
      title: "Review working features",
      body: "We build the agreed features in stages and test them together, including what happens when a form fails or a connection drops.",
      review: "Try each milestone with your team and share feedback.",
      output: "A working test version and a record of fixes.",
    },
    {
      icon: "launch",
      name: "Launch",
      title: "Go live and take ownership",
      body: "We check the release with you, deploy it and verify the most important tasks on the live product.",
      review: "Approve the release and choose who manages updates.",
      output: "A live product, handover guide and agreed support plan.",
    },
  ],
} as const;

export const servicesEngagement = {
  label: "Engagement models",
  title: "Three ways to",
  accent: "work together.",
  intro: "Choose a model based on how much of the work you can define today.",
  email: "orbinexit19@gmail.com",
  subject: "Project enquiry",
  items: [
    {
      icon: "scope",
      title: "Fixed Price",
      tag: "Defined scope",
      description:
        "You know what you want to launch, like a company website with a set list of pages.",
      points: [
        "Agree on the deliverables upfront",
        "Set one price for the agreed work",
        "Review costs before adding features",
      ],
      action: "Request a quote",
    },
    {
      icon: "team",
      title: "Dedicated Team",
      tag: "Ongoing product",
      description:
        "You need the same people to build and improve your product across multiple releases.",
      points: [
        "Choose the roles your product needs",
        "Reserve time with the same team",
        "Adjust priorities between releases",
      ],
      action: "Discuss your team",
    },
    {
      icon: "time",
      title: "Hourly Development",
      tag: "Flexible tasks",
      description:
        "You have a bug to fix, an integration to update or a few small improvements in mind.",
      points: [
        "Start with a single task",
        "Agree on an hourly rate",
        "Review time spent on each task",
      ],
      action: "Describe a task",
    },
  ],
} as const;

type ServiceReview = {
  name: string;
  role: string;
  company: string;
  image: string;
  rating: 1 | 2 | 3 | 4 | 5;
  quote: string;
};

export const servicesTestimonials = {
  label: "Client testimonials",
  title: "In our clients’",
  accent: "words.",
  demo: "Design preview · Fictional reviews",
  previous: "Previous review",
  next: "Next review",
  pause: "Pause slideshow",
  play: "Play slideshow",
  jump: "Show review",
  stars: "out of 5 stars",
  interval: 8000,
  // Add approved reviews here, using the same fields as the samples.
  reviews: [] as ServiceReview[],
  samples: [
    {
      name: "Alex Morgan",
      role: "Founder",
      company: "Elm Studio",
      image: "/images/testimonials/1.png",
      rating: 5,
      quote:
        "We used to confirm every booking by phone. Now customers choose a time on the website, and our team sees the change right away.",
    },
    {
      name: "Sam Lee",
      role: "Product Lead",
      company: "Northline",
      image: "/images/testimonials/2.png",
      rating: 4,
      quote:
        "Trying the prototype on our own phones helped us spot a confusing checkout step before development started.",
    },
    {
      name: "Robin Ellis",
      role: "Operations Lead",
      company: "Fieldworks",
      image: "/images/testimonials/3.png",
      rating: 5,
      quote:
        "Our orders and stock counts finally live in one place. The handover session showed us how to manage the dashboard ourselves.",
    },
  ] as ServiceReview[],
};

export const servicesFAQ = {
  label: "Frequently asked questions",
  title: "Before we",
  accent: "get started.",
  intro:
    "Have a question about your project? Tell us what you’re planning and where you need help.",
  contact: { label: "Ask our team", href: "/contact" },
  items: [
    {
      question: "How much will my project cost?",
      answer:
        "The main factors are the features, the platforms you need and the systems we’ll connect. Send us a short list of must-haves and your budget range so we can suggest what to include in the first release.",
    },
    {
      question: "How soon can we launch?",
      answer:
        "A simple website usually takes less time than an app with payments and user accounts. If you have a deadline, share it early so we can plan the essentials first and schedule other features for later.",
    },
    {
      question: "How do payments work?",
      answer:
        "A fixed price covers an agreed scope. A dedicated team reserves time for ongoing work, while hourly billing covers time spent on individual tasks. Your proposal should specify the payment schedule and any third-party fees.",
    },
    {
      question: "Can I change the scope during development?",
      answer:
        "Yes. Tell us what has changed. We’ll explain the impact on cost and timing so you can decide whether to add the feature now, swap it for another task or save it for a later release.",
    },
    {
      question: "Will I own the source code?",
      answer:
        "Ownership and repository access depend on the project agreement. Ask us to specify what transfers to you and when. Third-party libraries, fonts and plugins remain subject to their own licences.",
    },
    {
      question: "What support is available after launch?",
      answer:
        "Support can include bug fixes, security updates and new features. Before launch, we can agree on who handles each task, how to report issues and which work costs extra.",
    },
  ],
} as const;

export const servicesWorkTogether = {
  label: "Let’s work together",
  title: "What’s your",
  accent: "next project?",
  description:
    "Tell us who it’s for and what you want to improve. We’ll help you decide what to build first and outline the cost and timeline.",
  action: { label: "Start a project", href: "/contact" },
  email: "orbinexit19@gmail.com",
  phone: "+880 1613 543559",
} as const;

export const serviceDetails = {
  label: "Orbinex IT / Services",
  tools: "Technology options",
  brief: "What to send us",
  next: "Next service",
  items: {
    "web-development": {
      tools: ["Next.js", "TypeScript", "Tailwind CSS"],
      brief:
        "Share your current URL, the pages you need and the action you want visitors to take.",
    },
    "mobile-apps": {
      tools: ["Flutter", "React Native", "Firebase"],
      brief:
        "Tell us who will use the app, which phones they use and the first task they need to complete.",
    },
    "software-integration": {
      tools: ["Node.js", "PostgreSQL", "REST APIs"],
      brief:
        "List the tools you use and walk us through one task your team repeats every day.",
    },
    "ui-ux-design": {
      tools: ["Figma", "FigJam", "Storybook"],
      brief:
        "Share a screen or sketch and describe where users hesitate or leave the flow.",
    },
    "e-commerce": {
      tools: ["Shopify", "WooCommerce", "Next.js"],
      brief:
        "Tell us about your catalogue, delivery areas and preferred payment methods.",
    },
    "ai-automation": {
      tools: ["Python", "FastAPI", "n8n"],
      brief:
        "Describe one repetitive task, share a fictional example and identify the decisions your team must approve.",
    },
  },
} satisfies {
  label: string;
  tools: string;
  brief: string;
  next: string;
  items: Record<
    (typeof servicesOverview.items)[number]["slug"],
    { tools: string[]; brief: string }
  >;
};
