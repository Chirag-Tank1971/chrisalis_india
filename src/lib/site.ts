// Central place for brand + contact details.
// TODO(client): replace placeholders marked below with confirmed details.

export const site = {
  name: "Chrisalis",
  fullName: "Chrisalis India",
  tagline: "Jaipur's multi-designer destination since 2005",
  description:
    "Chrisalis is one of Jaipur's first multi-designer stores — a curation of the finest Indian labels in lehengas, sarees, suits, kurtis, gowns and accessories.",
  since: 2005,
  // Public address of the live site — used for WhatsApp link previews and social share cards.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://chrisalis-india.vercel.app",
  city: "Jaipur",

  address: ["Goyal House, 24, Ajmer Road", "Jaipur, Rajasthan", "India"],

  // TODO(client): confirm phone, WhatsApp and hours
  phone: "+91 63675 83182",
  whatsapp: "916367583182", // digits only, country code first
  email: "hello@chrisalisindia.com",
  hours: "Mon – Sun · 11:00 am – 8:30 pm",
  openHours: { open: "11:00", close: "20:30" }, // 24h, Jaipur time — drives the live "Open now" label
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Chrisalis+Goyal+House+24+Ajmer+Road+Jaipur",

  social: {
    instagram: "https://www.instagram.com/chrisalis_india/",
    facebook: "https://www.facebook.com/ChrisalisIndia/",
  },
};

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
