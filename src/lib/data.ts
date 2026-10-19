export const EMAIL = "info@lovinabeachestate.com";

export type VillaId = 1 | 2 | 3;

export const villas = [
  {
    id: 1 as VillaId,
    name: "The Beachfront Villa",
    full: "Villa 1 - The Beachfront Villa",
    bedrooms: 6,
    guests: 12,
    line: "Six bedrooms on the sand, with pool, gardens and the sea at the gate.",
    image: "/images/heroes/villa-1-beachfront-villa-hero.avif",
    thumbs: [
      "/images/villas/beachfront-villa/beachfront-villa-bedroom.avif",
      "/images/villas/beachfront-villa/beachfront-villa-outdoor-living.avif",
    ],
    setting: "On the shore",
  },
  {
    id: 2 as VillaId,
    name: "The Horizon Villa",
    full: "Villa 2 - The Horizon Villa",
    bedrooms: 4,
    guests: 8,
    line: "Four bedrooms facing the horizon. Intimate, open and right by the water.",
    image: "/images/heroes/villa-2-horizon-villa-hero.avif",
    thumbs: [
      "/images/villas/horizon-villa/horizon-villa-bedroom.avif",
      "/images/villas/horizon-villa/horizon-villa-living-room.avif",
    ],
    setting: "On the shore",
  },
  {
    id: 3 as VillaId,
    name: "The Hillview Villa",
    full: "Villa 3 - The Hillview Villa",
    bedrooms: 9,
    guests: 18,
    line: "Nine bedrooms on the hill. The largest villa, made for groups and retreats.",
    image: "/images/heroes/villa-3-hillview-villa-hero.avif",
    thumbs: [
      "/images/villas/hillview-villa/hillview-villa-bedroom.avif",
      "/images/villas/hillview-villa/hillview-villa-fireplace.avif",
    ],
    setting: "On the hill",
  },
];

export type Combo = {
  key: string;
  name: string;
  bedrooms: number;
  guests: number;
  line: string;
  image: string;
};

/** Every bookable configuration, keyed by sorted villa ids. */
export const combos: Record<string, Combo> = {
  "1": { key: "1", name: "The Beachfront Villa", bedrooms: 6, guests: 12, line: "Private pool and direct access to the sea.", image: "/images/heroes/villa-1-beachfront-villa-hero.avif" },
  "2": { key: "2", name: "The Horizon Villa", bedrooms: 4, guests: 8, line: "For couples, friends and smaller families.", image: "/images/heroes/villa-2-horizon-villa-hero.avif" },
  "3": { key: "3", name: "The Hillview Villa", bedrooms: 9, guests: 18, line: "Hilltop space for retreats and extended groups.", image: "/images/heroes/villa-3-hillview-villa-hero.avif" },
  "12": { key: "12", name: "Beachfront Estate", bedrooms: 10, guests: 20, line: "Both shoreline villas for medium-sized groups.", image: "/images/heroes/beachfront-estate-hero.avif" },
  "13": { key: "13", name: "Family Estate", bedrooms: 15, guests: 30, line: "Beach and hill together for larger family gatherings.", image: "/images/heroes/family-estate-hero.avif" },
  "23": { key: "23", name: "Retreat Estate", bedrooms: 13, guests: 26, line: "Horizon and Hillview for retreats and celebrations.", image: "/images/heroes/retreat-estate-hero.avif" },
  "123": { key: "123", name: "Exclusive Estate Buyout", bedrooms: 19, guests: 38, line: "All three villas, reserved for your group alone.", image: "/images/heroes/exclusive-estate-hero.avif" },
};

export const events = [
  {
    name: "Weddings & Celebrations",
    line: "Private coastal celebrations by the sea.",
    image: "/images/retreats-events/weddings-celebrations/wedding-hero.avif",
  },
  {
    name: "Yoga Retreats",
    line: "Open pavilions for yoga and wellness.",
    image: "/images/retreats-events/yoga-retreats/yoga-pavilion.avif",
  },
  {
    name: "Business Retreats",
    line: "A calm setting for focused off-sites.",
    image: "/images/retreats-events/business-retreats/business-retreat-hero.avif",
  },
];

export const experiences = [
  { name: "Sunset boat cruise", image: "/images/activities-services/boat-kayaks/boat-sunset-cruise.avif" },
  { name: "Kayaking at sunset", image: "/images/activities-services/boat-kayaks/kayaking-sunset.avif" },
  { name: "Beach barbecue", image: "/images/activities-services/breakfast-dining/dining-beach-bbq.avif" },
  { name: "Spa & massage", image: "/images/activities-services/additional-services/spa-massage.avif" },
  { name: "Tropical buffet", image: "/images/activities-services/breakfast-dining/dining-tropical-buffet.avif" },
  { name: "Hillside ceremonies", image: "/images/retreats-events/weddings-celebrations/wedding-hillside-pavilion.avif" },
  { name: "Poolside yoga", image: "/images/retreats-events/yoga-retreats/yoga-poolside-sunset.avif" },
];

export const gallery = [
  { src: "/images/villas/beachfront-villa/beachfront-villa-pool-ocean-view.avif", alt: "Pool and ocean view at the Beachfront Villa" },
  { src: "/images/villas/horizon-villa/horizon-villa-outdoor-bale.avif", alt: "Outdoor bale at the Horizon Villa at sunset" },
  { src: "/images/villas/beachfront-villa/beachfront-villa-dining.avif", alt: "Dining room at the Beachfront Villa" },
  { src: "/images/villas/hillview-villa/hillview-villa-bedroom-3.avif", alt: "Bedroom at the Hillview Villa" },
  { src: "/images/villas/beachfront-villa/beachfront-villa-garden.avif", alt: "Garden dinner by the sea" },
  { src: "/images/villas/horizon-villa/horizon-villa-pool.avif", alt: "Pool at the Horizon Villa" },
  { src: "/images/villas/hillview-villa/hillview-villa-roof-terrace.avif", alt: "Roof terrace at the Hillview Villa" },
  { src: "/images/villas/beachfront-villa/beachfront-villa-relax-area.avif", alt: "Shaded lounge beside the pool" },
  { src: "/images/villas/horizon-villa/horizon-villa-overview.avif", alt: "Horizon Villa terrace and sea at sunset" },
  { src: "/images/villas/beachfront-villa/beachfront-villa-exterior.avif", alt: "Entrance to Villa Lovina Beach" },
];
