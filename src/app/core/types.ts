export type ProjectCategory = "business" | "ecommerce" | "custom";

export type Project = {
  id: string;
  slug: string;
  name: string;
  client: string | null;
  category: ProjectCategory;
  summary: string | null;
  description: string | null;
  technologies: string[];
  services: string[];
  /** Services from the 16 on the site (content.ts slugs), main service first */
  service_slugs?: string[] | null;
  cover_url: string | null;
  gallery: string[];
  live_url: string | null;
  featured: boolean;
  published: boolean;
  sort_order: number;
  created_at?: string;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string | null;
  company: string | null;
  quote: string;
  photo_url: string | null;
  /** 1 to 5 stars, defaults to 5 */
  rating?: number | null;
  published: boolean;
  sort_order: number;
};

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  bio: string | null;
  photo_url: string | null;
  linkedin_url: string | null;
  /** Short skill chips shown on the founder card */
  skills?: string[] | null;
  sort_order: number;
};

export type SiteSettings = {
  email: string | null;
  phone: string | null;
  whatsapp: string | null;
  instagram: string | null;
  linkedin: string | null;
  location: string | null;
};

export const categoryLabels: Record<ProjectCategory, string> = {
  business: "Business website",
  ecommerce: "Ecommerce",
  custom: "Custom development",
};
