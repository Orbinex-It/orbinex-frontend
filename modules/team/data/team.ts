import { office, pages } from "@/modules/site/data/navigation";

export const teamMetadata = {
  title: "Our Team",
  description:
    "Meet the leadership, engineering, product, marketing, QA and legal teams at Orbinex IT.",
};
export const teamContact = {
  href: pages.contact.href,
  email: office.email,
  phone: office.phone,
  tel: office.tel,
};

export const teamHero = {
  label: "Our team",
  title: "The people behind",
  accent: "Orbinex IT",
  description:
    "Meet the people in Dhaka who plan, build, test and market digital products at Orbinex IT.",
  button: "Work with us",
  photos: [
    "/images/team/hero/1.jpg",
    "/images/team/hero/2.jpg",
    "/images/team/hero/3.jpg",
    "/images/team/hero/4.jpg",
    "/images/team/hero/5.jpg",
  ],
};

export const teamLeadership = {
  bioLabel: "Biography",
  label: "Orbinex IT",
  title: "Our",
  accent: "leadership",
  description:
    "Meet the people guiding our work across business, operations and technology.",
  leaders: [
    {
      name: "Nahiyan Khan Nirob",
      role: "Managing Director",
      photo: "/images/team/members/nirob.png",
      bio: "Oversees business strategy and long-term planning at Orbinex IT.",
    },
    {
      name: "Md Mehedi Hassan",
      role: "Chief Executive Officer",
      photo: "/images/team/members/mehedi.png",
      bio: "Leads day-to-day operations and sets priorities for client projects.",
    },
    {
      name: "Emon Saha Joy",
      role: "Chief Technology Officer",
      photo: "/images/team/members/joy.png",
      bio: "Guides technology choices and software architecture across projects.",
    },
  ],
};

export const teamMembers = {
  bioLabel: "Biography",
  label: "Orbinex IT",
  title: "Meet our",
  accent: "team",
  all: "All",
  filter: "Filter by department",
  status: "team members shown",
  members: [
    {
      name: "Md. Sajib Miah",
      role: "Head of Engineering",
      department: "Engineering",
      photo: "/images/team/members/sajib.png",
      bio: "Leads the engineering team from technical planning through release.",
    },
    {
      name: "Emamul Momin Emon",
      role: "Head of Marketing",
      department: "Marketing",
      photo: "/images/team/members/emon.png",
      bio: "Sets marketing priorities and guides campaign planning.",
    },
    {
      name: "Jubayer Rafi",
      role: "Senior Digital Marketing Executive",
      department: "Marketing",
      photo: "/images/team/members/jubaer.png",
      bio: "Runs digital campaigns and tracks performance to improve future outreach.",
    },
    {
      name: "Redwan Ahmed",
      role: "Social Media & Digital Marketing Officer",
      department: "Marketing",
      photo: "/images/team/members/redwan.png",
      bio: "Plans social content and manages digital campaigns.",
    },
    {
      name: "Tahmid Shah Tamim",
      role: "Senior Software Quality Assurance Engineer",
      department: "QA",
      photo: "/images/team/members/tamim.png",
      bio: "Tests software, documents defects and verifies fixes before release.",
    },
    {
      name: "Imtiaz Ahmed Oyon",
      role: "Product Officer",
      department: "Product",
      photo: "/images/team/members/oyon.png",
      bio: "Translates customer needs into product requirements and feature priorities.",
    },
    {
      name: "Biswajit Saha Tapu",
      role: "Legal Advisor",
      department: "Legal",
      photo: "/images/team/members/tapu.png",
      bio: "Advises the team on contracts and legal matters.",
    },
    {
      name: "Ruhul Amin Rifat",
      role: "Office Executive",
      department: "Marketing",
      photo: "/images/team/members/rifat.png",
      bio: "Advises the team on contracts and legal matters.",
    },
  ],
};

export const teamLife = {
  label: "Life at Orbinex IT",
  title: "Life beyond",
  accent: "the code.",
  description:
    "A sketch on the whiteboard, a second pair of eyes on a tricky bug, a coffee break that turns into a new idea. This is how we work together.",
  previous: "Previous photo",
  next: "Next photo",
  gallery: "Team photo gallery",
  play: "Play gallery",
  pause: "Pause gallery",
  photos: [
    {
      src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&q=80",
      title: "Around the table",
    },
    {
      src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&q=80",
      title: "Whiteboard sessions",
    },
    {
      src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&q=80",
      title: "Our workspace",
    },
    {
      src: "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=900&q=80",
      title: "Sharing ideas",
    },
    {
      src: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900&q=80",
      title: "Better together",
    },
  ],
};

export const teamJoin = {
  label: "Join our team",
  title: "What would you",
  accent: "build with us?",
  description:
    "Tell us about a project you’re proud of, the part you played, and what you’d like to work on next at Orbinex IT.",
  button: "Apply Now",
  prompt: "Send your CV or portfolio to",
  tagOne: "Your ideas",
  tagTwo: "Our next project",
  subject: "Orbinex IT application — [Role] — [Your name]",
  body: [
    "Hello Orbinex IT,",
    "",
    "I’m interested in working with your team as a ...",
    "A project I’m proud of and what I contributed:",
    "Portfolio or CV link:",
    "",
    "Best,",
    "[Your name]",
  ].join("\r\n"),
};

export const teamWorkTogether = {
  label: "Let’s work together",
  title: "You’ve met our team.",
  accent: "Tell us your idea.",
  description:
    "What would you like to make easier for your customers? We’ll help you decide what to build first, from a simpler checkout to a new mobile app.",
  button: "Start a Project",
};
