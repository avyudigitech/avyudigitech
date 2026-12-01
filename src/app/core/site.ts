import { environment } from '../../environments/environment';

export const site = {
  name: 'AVYU Digitech',
  url: environment.siteUrl.replace(/\/$/, ''),
  title: 'AVYU Digitech | Websites, online stores and digital marketing for businesses in India and worldwide',
  description:
    'AVYU Digitech builds business websites, ecommerce stores and web apps for businesses in India and around the world, with SEO, marketing and support after launch.',
};

/** True when a value is still an unfilled {{placeholder}} or empty. */
export function isPlaceholder(value?: string | null): boolean {
  return !value || value.trim().startsWith('{{');
}

/** Builds a wa.me link, or returns null when no real number is set. */
export function whatsappLink(number?: string | null, text?: string): string | null {
  if (isPlaceholder(number)) return null;
  const digits = (number || '').replace(/\D/g, '');
  if (digits.length < 10) return null;
  const full = digits.length === 10 ? `91${digits}` : digits;
  return `https://wa.me/${full}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}

export const whatsappGreeting = 'Hi AVYU Digitech, I would like to start a project.';

export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
