import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { StayGallery } from "@/components/StayGallery";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { visibleStays } from "@/data/stays";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { interpolate } from "@/lib/format";
import { getWhatsAppUrl } from "@/lib/whatsapp";

type StaysSectionProps = {
  locale: Locale;
  dict: Dictionary;
};

/**
 * Partner accommodation side by side: photo gallery, name, a short text, a few
 * highlights and a button to the place's own WhatsApp, with a message saying
 * the visitor comes from BUTURFOGO. Renders nothing while there is no stay to
 * show (see data/stays.ts).
 */
export function StaysSection({ locale, dict }: StaysSectionProps) {
  if (visibleStays.length === 0) return null;
  const texts = dict.stays;

  return (
    <section
      id="alojamento"
      aria-labelledby="stays-title"
      className="scroll-mt-20 border-t border-white/[0.06] bg-volcanic py-20 sm:py-28"
    >
      <Container>
        <SectionHeading
          titleId="stays-title"
          title={texts.title}
          description={texts.description}
        />

        <ul className="mt-10 grid gap-14 md:grid-cols-2 md:gap-8 lg:gap-10">
          {visibleStays.map((stay) => {
            const item = texts.items[stay.id];
            const message = interpolate(texts.whatsappMessage, {
              name: stay.name,
            });

            return (
              <li key={stay.id}>
                <article className="flex h-full flex-col">
                  {stay.photos.length > 0 ? (
                    <StayGallery
                      slides={stay.photos.map((photo) => ({
                        src: photo.src,
                        alt: `${texts.rooms[photo.room]} — ${stay.name}`,
                        caption: texts.rooms[photo.room],
                      }))}
                      labels={{
                        ...texts.gallery,
                        name: interpolate(texts.gallery.name, {
                          name: stay.name,
                        }),
                      }}
                    />
                  ) : (
                    <p className="flex aspect-4/3 items-center justify-center rounded-lg bg-white/5 text-sm text-cream/40">
                      {texts.photoSoon}
                    </p>
                  )}

                  <p className="mt-5 text-xs font-semibold tracking-[0.24em] text-sand uppercase">
                    {item.location}
                  </p>
                  <h3 className="mt-2 font-heading text-[clamp(1.375rem,1.2rem+0.6vw,1.75rem)] leading-[1.2] font-extrabold tracking-tight text-balance text-cream">
                    {stay.name}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-pretty text-cream/65">
                    {item.description}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[13px] leading-5 text-cream/80"
                      >
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  {/* Pushed to the bottom so both buttons line up. */}
                  <div className="mt-auto flex flex-col gap-4 pt-7 sm:flex-row sm:items-center sm:gap-6">
                    <a
                      href={getWhatsAppUrl({
                        locale,
                        message,
                        phone: stay.whatsapp,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-lava/60 px-6 text-base font-semibold text-cream transition-colors outline-none hover:bg-lava hover:text-white focus-visible:ring-2 focus-visible:ring-lava/70"
                    >
                      <WhatsAppIcon className="size-[18px]" />
                      {texts.ask}
                      <span className="sr-only">
                        {" "}
                        — {stay.name} {dict.booking.opensWhatsapp}
                      </span>
                    </a>
                    {stay.instagram && (
                      <a
                        href={stay.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1 text-sm text-cream/70 underline decoration-white/20 underline-offset-4 transition-colors outline-none hover:text-cream hover:decoration-lava focus-visible:ring-2 focus-visible:ring-lava/70"
                      >
                        Instagram
                        <ArrowUpRight aria-hidden="true" className="size-3.5" />
                        <span className="sr-only"> — {stay.name}</span>
                      </a>
                    )}
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
