import { contact } from "@/content/contact";

export type Channel = "whatsapp" | "telegram" | "email";

/** Deep links that open the app directly. Returns null when the channel is not configured yet. */
export function channelHref(channel: Channel, message?: string): string | null {
  const text = message ? encodeURIComponent(message) : "";
  switch (channel) {
    case "whatsapp":
      return contact.whatsapp ? `https://wa.me/${contact.whatsapp}${text ? `?text=${text}` : ""}` : null;
    case "telegram":
      return contact.telegram ? `https://t.me/${contact.telegram}` : null;
    case "email":
      return contact.email ? `mailto:${contact.email}${text ? `?body=${text}` : ""}` : null;
  }
}

export const mailtoHref = (subject: string, body: string) =>
  contact.email ? `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` : null;

export const contactEmail = () => contact.email;
