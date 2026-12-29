export const contactMetadata = {
  title: "Contact Us",
  description:
    "Discuss a website, mobile app or software project with Orbinex IT in Mirpur, Dhaka.",
};
export const contact = {
  label: "Contact us",
  title: "Let’s talk",
  accent: "about your idea.",
  intro:
    "What would you like to make easier for your customers or your team? A few sentences are enough to start.",
  email: "orbinexit19@gmail.com",
  phone: "+880 1613 543559",
  location: "Mirpur-6, Dhaka, Bangladesh",
  labels: ["Email us", "Call us", "Find us on Google Maps"],
  form: {
    title: "Start a conversation",
    name: "Your name",
    email: "Email address",
    services: "What do you need?",
    hint: "Select any that apply",
    options: [
      "Web development",
      "Mobile app",
      "UI/UX design",
      "E-commerce",
      "Custom software",
      "AI & automation",
    ],
    message: "Project details",
    placeholder: "Tell us about your goals, timeline or budget…",
    submit: "Submit",
    sending: "Sending…",
    success: "Thanks! Your enquiry has been submitted.",
    error: "We couldn't confirm submission. Please retry or email us directly.",
    invalid: "Check your name, email and project details.",
    limit: "Too many attempts. Please try again in a few minutes.",
    note: "We’ll reply to the email address you provide.",
    subject: "Orbinex IT project enquiry",
    required: "Please enter your name and project details.",
  },
};

export const officeLocation = {
  label: "Office location",
  title: "Find us in",
  accent: "Dhaka.",
  note: "The map shows our neighbourhood. Please call before visiting so we can share the exact entrance and arrange a time.",
  call: "Call before visiting",
  open: "Open in Google Maps",
  load: "Load interactive map",
  close: "Close map",
  titleMap: "Google Maps · Mirpur-6, Dhaka",
  caption: "Area preview · Illustrated",
  // Optional: replace with the office coordinates, e.g. "latitude,longitude".
  query: contact.location,
  zoom: 15,
};

export const contactNextSteps = {
  label: "After your enquiry",
  title: "What happens",
  accent: "next?",
  intro:
    "A short email is enough to get started. Here’s how we turn your idea into a project plan.",
  step: "Step",
  items: [
    {
      icon: "message",
      title: "We review your idea",
      description:
        "We read your message and reply with questions about your goals, your customers and any deadlines.",
    },
    {
      icon: "call",
      title: "We talk it through",
      description:
        "On a call or by email, we decide together which features matter most and what can wait until later.",
    },
    {
      icon: "plan",
      title: "You review the plan",
      description:
        "We share the proposed scope, cost and timeline. Once you approve the plan, we agree on a start date.",
    },
  ],
} as const;

export const contactFAQ = {
  label: "Contact FAQ",
  title: "Before you",
  accent: "reach out.",
  intro:
    "Have a different question? Email our team directly, even if you’re still working out the details.",
  contact: { label: "Email our team", href: "mailto:" + contact.email },
  items: [
    {
      question: "What should I include in my first message?",
      answer:
        "Tell us what you want to build, who will use it and one problem it should solve. If you have a launch date or budget range in mind, include that too.",
    },
    {
      question: "Does the contact form send my email?",
      answer: `Yes. Submit sends your enquiry directly to ${contact.email}. You don’t need to open an email app.`,
    },
    {
      question: "Do I need a project brief or design files?",
      answer:
        "A few sentences are enough to start. If you already have a brief, sketches or screenshots, include a link in your message. Please leave out passwords and private customer data.",
    },
    {
      question: "How can I arrange a call?",
      answer:
        "Email us two or three time slots that work for you, along with your time zone and preferred meeting platform. Please wait for confirmation before joining.",
    },
    {
      question: "Can I get in touch from outside Bangladesh?",
      answer:
        "Yes. Include your country and time zone so we can find a convenient time to talk. If you prefer email, we can start the discussion there.",
    },
    {
      question: "Can I visit the office in person?",
      answer: `Please call ${contact.phone} before travelling to ${contact.location}. The map shows the neighbourhood. Call to confirm a meeting time and get directions to the entrance.`,
    },
  ],
} as const;
