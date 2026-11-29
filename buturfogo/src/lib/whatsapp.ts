import { siteConfig } from "@/config/site";
import { defaultLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

type WhatsAppUrlOptions = {
  /** Selects the language of the default pre-filled message. Defaults to "pt". */
  locale?: Locale;
  /** Custom pre-filled message; overrides the locale's default message. */
  message?: string;
  /** Another number (e.g. a partner's), digits only. Defaults to BUTURFOGO's. */
  phone?: string;
};

/**
 * Builds a wa.me link with a pre-filled message, to BUTURFOGO unless another
 * number is given.
 * Server-side helper: reads the dictionaries, so call it in Server Components
 * and pass the resulting URL to Client Components.
 */
export function getWhatsAppUrl({
  locale = defaultLocale,
  message,
  phone = siteConfig.whatsapp.phone,
}: WhatsAppUrlOptions = {}): string {
  const text = message ?? getDictionary(locale).booking.whatsappMessage;

  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}
