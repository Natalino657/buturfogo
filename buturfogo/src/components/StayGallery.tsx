"use client";

import { useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { interpolate } from "@/lib/format";
import { cn } from "@/lib/utils";

/** Horizontal finger movement, in pixels, that counts as a swipe. */
const SWIPE_DISTANCE = 40;

export type GallerySlide = {
  src: string;
  alt: string;
  /** Short name shown over the photo, e.g. "Cozinha". */
  caption: string;
};

type StayGalleryProps = {
  slides: readonly GallerySlide[];
  labels: {
    /** Accessible name of the gallery. */
    name: string;
    previous: string;
    next: string;
    /** Placeholders: {current}, {total}. */
    counter: string;
  };
};

const arrowClass =
  "absolute top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-volcanic/70 text-cream backdrop-blur-sm transition-colors outline-none hover:bg-volcanic focus-visible:ring-2 focus-visible:ring-lava/70";

/**
 * Photos of one place in a single frame, moved back and forth with the arrow
 * buttons, the keyboard arrows or a swipe. The whole photo is always visible
 * (upright photos get dark sides). Only the current photo and its two
 * neighbours are loaded.
 */
export function StayGallery({ slides, labels }: StayGalleryProps) {
  const [active, setActive] = useState(0);
  const touchStart = useRef<number | null>(null);
  const total = slides.length;
  const several = total > 1;

  function move(step: number) {
    setActive((current) => (current + step + total) % total);
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    move(event.key === "ArrowRight" ? 1 : -1);
  }

  function onTouchEnd(event: TouchEvent) {
    if (touchStart.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStart.current;
    touchStart.current = null;
    if (several && Math.abs(distance) >= SWIPE_DISTANCE) {
      move(distance < 0 ? 1 : -1);
    }
  }

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={labels.name}
      onKeyDown={several ? onKeyDown : undefined}
      onTouchStart={(event) => {
        touchStart.current = event.touches[0].clientX;
      }}
      onTouchEnd={onTouchEnd}
      className="relative aspect-4/3 touch-pan-y overflow-hidden rounded-lg bg-black/40"
    >
      {slides.map((slide, index) => {
        const distance = Math.abs(index - active);
        // Neighbours (including across the ends) are ready before they show.
        if (Math.min(distance, total - distance) > 1) return null;
        const visible = index === active;

        return (
          <Image
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            aria-hidden={!visible}
            fill
            sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
            className={cn(
              "object-contain transition-opacity duration-300 motion-reduce:transition-none",
              visible ? "opacity-100" : "opacity-0"
            )}
          />
        );
      })}

      <p className="absolute bottom-3 left-3 rounded-full bg-volcanic/70 px-3 py-1 text-[13px] text-cream backdrop-blur-sm">
        {slides[active].caption}
      </p>

      {several && (
        <>
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label={labels.previous}
            className={cn(arrowClass, "left-3")}
          >
            <ChevronLeft aria-hidden="true" className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label={labels.next}
            className={cn(arrowClass, "right-3")}
          >
            <ChevronRight aria-hidden="true" className="size-5" />
          </button>

          <p
            aria-live="polite"
            className="absolute right-3 bottom-3 rounded-full bg-volcanic/70 px-3 py-1 text-[13px] text-cream/85 tabular-nums backdrop-blur-sm"
          >
            <span aria-hidden="true">
              {active + 1} / {total}
            </span>
            <span className="sr-only">
              {interpolate(labels.counter, {
                current: String(active + 1),
                total: String(total),
              })}
              : {slides[active].caption}
            </span>
          </p>
        </>
      )}
    </div>
  );
}
