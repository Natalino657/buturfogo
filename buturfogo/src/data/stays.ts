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
  | "detail"
  | "exterior"
  | "terrace"
  | "bathroom";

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

/** [file number, room] for public/images/stays/casa-helena/. */
const casaHelenaRooms: readonly [string, RoomId][] = [
  ["01", "exterior"],
  ["02", "exterior"],
  ["03", "exterior"],
  ["04", "exterior"],
  ["05", "exterior"],
  ["06", "terrace"],
  ["07", "bedroom"],
  ["08", "bedroom"],
  ["09", "bedroom"],
  ["10", "bedroom"],
  ["11", "bedroom"],
  ["12", "bedroom"],
  ["13", "bedroom"],
  ["14", "bedroom"],
  ["15", "bedroom"],
  ["16", "bedroom"],
  ["17", "bedroom"],
  ["18", "bathroom"],
  ["19", "bathroom"],
  ["20", "bathroom"],
  ["21", "bathroom"],
  ["22", "bathroom"],
];

/** Photos in public/images/stays/<folder>/<folder>-<number>.webp. */
function toPhotos(
  folder: string,
  list: readonly [string, RoomId][],
): StayPhoto[] {
  return list.map(([number, room]) => ({
    src: `/images/stays/${folder}/${folder}-${number}.webp`,
    room,
  }));
}

export const stays: readonly Stay[] = [
  {
    id: "caboRico",
    name: "Cabo Rico Airbnb & Villas",
    instagram: "https://www.instagram.com/caborico_airbnbvillas/",
    whatsapp: "2385930150",
    photos: toPhotos("cabo-rico", caboRicoRooms),
    published: true,
  },
  {
    id: "casaHelena",
    name: "Casa Helena",
    whatsapp: "2389895896",
    photos: toPhotos("casa-helena", casaHelenaRooms),
    published: true,
  },
];

export const visibleStays = stays.filter(
  (stay) => stay.published || process.env.NODE_ENV !== "production",
);
