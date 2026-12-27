export const SITE = {
  phone: "5571982603478",
  phoneDisplay: "(71) 98260-3478",
  email: "contato@santo.dev",
  instagramUrl: "https://www.instagram.com/santo.dev/",
} as const;

export function whatsappUrl(message: string): string {
  return `https://wa.me/${SITE.phone}?text=${encodeURIComponent(message)}`;
}

export const THEME_STORAGE_KEY = "santoDevX-theme";
