export const WHATSAPP_NUMBER = '94777676958';
export const SECONDARY_PHONE = '+94 777 676 408';
export const PRIMARY_PHONE = '+94 777 676 958';
export const CONTACT_EMAIL = 'hello@saruliyadda.com';

/**
 * Resolves a public asset path respecting Vite's configured base path.
 */
export function img(path) {
  const base = typeof __BASE_PATH__ !== 'undefined' ? __BASE_PATH__ : '/';
  const clean = path.startsWith('/') ? path.slice(1) : path;
  return `${base}${clean}`;
}

/**
 * Generates a pre-filled WhatsApp chat URL for Saruliyadda customer inquiries.
 */
export function whatsappUrl(message) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
