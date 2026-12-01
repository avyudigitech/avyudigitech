import type { Project, SiteSettings, TeamMember, Testimonial } from "./types";

/*
 * Fallback content shown only when Supabase is not connected yet.
 * Once Supabase keys are set, everything comes from the database and /admin.
 */

export const seedProjects: Project[] = [
  {
    id: "seed-1",
    slug: "sandhya-matching-collections",
    name: "Sandhya Matching Collections",
    client: "Sandhya Matching Collections",
    category: "ecommerce",
    summary: "An online store for a ladies matching centre, with catalogue, cart and online payments.",
    description:
      "An ecommerce store that lets customers browse the collection, add items to the cart and pay online. The shop manages products and orders from its own admin panel.",
    technologies: ["Next.js", "Supabase", "Razorpay"],
    services: ["Ecommerce store", "Payment gateway integration"],
    service_slugs: ["ecommerce", "maintenance"],
    cover_url: null,
    gallery: [],
    live_url: null,
    featured: true,
    published: true,
    sort_order: 1,
  },
  {
    id: "seed-2",
    slug: "ayyappa-car-travels",
    name: "Ayyappa Car Travels",
    client: "Ayyappa Car Travels",
    category: "business",
    summary: "A website for a car rental and cab service in Kukatpally, Hyderabad, built to bring in booking enquiries.",
    description:
      "A business website that presents the fleet and services clearly and makes it easy for customers to call or send a booking enquiry from their phone.",
    technologies: [],
    services: ["Business website"],
    service_slugs: ["business-websites", "local-seo"],
    cover_url: null,
    gallery: [],
    live_url: null,
    featured: true,
    published: true,
    sort_order: 2,
  },
];

export const seedTestimonials: Testimonial[] = [];

export const seedTeam: TeamMember[] = [
  {
    id: "team-1",
    name: "Aditya Varma",
    role: "Co-founder · Technology",
    bio: "I turn your idea into a fast, secure website that just works.",
    photo_url: null,
    linkedin_url: "https://www.linkedin.com/",
    skills: ["Websites", "Online stores", "Web apps", "Next.js · Angular"],
    sort_order: 1,
  },
  {
    id: "team-2",
    name: "Rohan Reddy",
    role: "Co-founder · Business and Growth",
    bio: "I make sure the right customers find you, and keep coming back.",
    photo_url: null,
    linkedin_url: "https://www.linkedin.com/",
    skills: ["Lead generation", "Meta and Google Ads", "Strategy", "Client success"],
    sort_order: 2,
  },
];

export const seedSettings: SiteSettings = {
  email: "{{email}}",
  phone: "{{phone}}",
  whatsapp: "{{whatsapp}}",
  instagram: "{{instagram}}",
  linkedin: "{{linkedin}}",
  location: "{{location}}",
};
