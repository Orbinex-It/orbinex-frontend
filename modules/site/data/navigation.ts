// Change labels, paths or display order here.
export const pages = {
  home: { label: "Home", href: "/" },
  services: { label: "Services", href: "/services" },
  projects: { label: "Projects", href: "/projects" },
  team: { label: "Team", href: "/team" },
  about: { label: "About Us", href: "/about" },
  contact: { label: "Contact Us", href: "/contact" },
} as const;

export const navigationLinks = Object.values(pages).map(
  ({ label, href }) => [label, href] as const,
);
export const office = {
  email: "orbinexit19@gmail.com",
  phone: "01613543559",
  tel: "tel:+8801613543559",
  location: "Mirpur-6, Dhaka, Bangladesh",
  map: "https://www.google.com/maps/search/?api=1&query=Mirpur-6%2C+Dhaka%2C+Bangladesh",
};
