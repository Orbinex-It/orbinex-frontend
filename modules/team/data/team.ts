import { office, pages } from "@/modules/site/data/navigation";

export const teamMetadata = {
  title: "Our Team",
  description:
    "Meet the designers, developers and testers behind Orbinex IT in Dhaka.",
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
    "Meet the designers, developers and testers in Dhaka who take your idea from a first sketch to a product people use every day.",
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
    "Meet the people guiding our work across business, product design and engineering.",
  leaders: [
    {
      name: "Nahiyan Khan Nirob",
      role: "Founder & CEO",
      photo: "/images/team/members/nirob.png",
      bio: "Nahiyan works with clients to define the problem, set priorities and agree on what a successful first release looks like.",
    },
    {
      name: "Mehedi Hasan Emon",
      role: "Head of Product Design",
      photo: "/images/team/members/mehedi.png",
      bio: "Mehedi leads user research and prototyping. She watches people try early designs and helps the team simplify the steps that slow them down.",
    },
    {
      name: "Emon Saha Joy",
      role: "Chief Technology Officer",
      photo: "/images/team/members/joy.png",
      bio: "Emon guides engineering decisions, reviews critical changes and helps developers keep each release reliable as the product grows.",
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
      role: "Product Designer",
      department: "Design",
      photo: "/images/team/members/sajib.png",
      bio: "Maps customer journeys and tests interactive prototypes before development begins.",
    },
    {
      name: "Emon Saha Joy",
      role: "Frontend Developer",
      department: "Development",
      photo: "/images/team/members/joy.png",
      bio: "Builds accessible interfaces that work across phones, tablets and desktops.",
    },
    {
      name: "Nahiyan Khan Nirob",
      role: "Backend Developer",
      department: "Development",
      photo: "/images/team/members/nirob.png",
      bio: "Connects applications to databases, payments and internal tools.",
    },
    {
      name: "Md. Mehedi Hasan",
      role: "QA Engineer",
      department: "QA",
      photo: "/images/team/members/mehedi.png",
      bio: "Tests customer journeys across browsers and helps developers reproduce bugs.",
    },
    {
      name: "Emamul Momin Emon",
      role: "Mobile Developer",
      department: "Development",
      photo: "/images/team/members/emon.png",
      bio: "Builds Android and iOS apps that stay responsive on slower connections.",
    },
    {
      name: "Zillur Rahman",
      role: "Visual Designer",
      department: "Design",
      photo: "/images/team/members/zillur.png",
      bio: "Creates icons, typography and reusable styles for web and mobile products.",
    },
    {
      name: "Jubaer Rafi",
      role: "Project Manager",
      department: "Operations",
      photo: "/images/team/members/jubaer.png",
      bio: "Coordinates releases and keeps clients updated on decisions and deadlines.",
    },
    {
      name: "Tapu",
      role: "Automation Tester",
      department: "QA",
      photo: "/images/team/members/bisso.png",
      bio: "Writes automated checks for critical workflows like signup and checkout.",
    },
    {
      name: "Ruhul Amin Rifat",
      role: "Automation Tester",
      department: "QA",
      photo: "/images/team/members/rifat.png",
      bio: "Writes automated checks for critical workflows like signup and checkout.",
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
