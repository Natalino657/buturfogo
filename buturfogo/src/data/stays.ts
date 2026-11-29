/**
 * Partner accommodation shown in the "Onde ficar" section.
 * Display texts (location, description, highlights) live in the dictionaries.
 *
 * A stay with `published: false` is a draft: it shows only in development.
 * While no stay is published, the section and its menu link stay off the
 * live site.
 */

export type StayId = "caboRico" | "casaHelena";

export type RoomId =
  | "livingRoom"
  | "diningRoom"
  | "kitchen"
  | "bedroom"
  | "workspace"
  | "detail";

export type StayPhoto = {
  /** Path under /public. */
  src: string;
  room: RoomId;
};

export type Stay = {
  id: StayId;
  /** Proper name, the same in every language. */
  name: string;
  /** The owner's photos, in gallery order; the first one is the cover. */
  photos: readonly StayPhoto[];
  /** Instagram profile URL. */
  instagram?: string;
  /** The place's own WhatsApp (country code + number, digits only). */
  whatsapp: string;
  published: boolean;
};

/** [file number, room] for public/images/stays/cabo-rico/. */
const caboRicoRooms: readonly [string, RoomId][] = [
  ["01", "livingRoom"],
  ["02", "livingRoom"],
  ["03", "livingRoom"],
  ["04", "diningRoom"],
  ["05", "diningRoom"],
  ["06", "diningRoom"],
  ["07", "kitchen"],
  ["08", "kitchen"],
  ["09", "kitchen"],
  ["10", "bedroom"],
  ["11", "bedroom"],
  ["12", "bedroom"],
  ["13", "bedroom"],
  ["14", "bedroom"],
  ["15", "bedroom"],
  ["16", "bedroom"],
  ["17", "bedroom"],
  ["18", "bedroom"],
  ["19", "detail"],
  ["20", "detail"],
  ["21", "workspace"],
];

export const stays: readonly Stay[] = [
  {
    id: "caboRico",
    name: "Cabo Rico Airbnb & Villas",
    instagram: "https://www.instagram.com/caborico_airbnbvillas/",
    whatsapp: "2385930150",
    photos: caboRicoRooms.map(([number, room]) => ({
      src: `/images/stays/cabo-rico/cabo-rico-${number}.webp`,
      room,
    })),
    published: false,
  },
  {
    id: "casaHelena",
    name: "Casa Helena",
    whatsapp: "2389895896",
    photos: [],
    published: false,
  },
];

export const visibleStays = stays.filter(
  (stay) => stay.published || process.env.NODE_ENV !== "production"
);
