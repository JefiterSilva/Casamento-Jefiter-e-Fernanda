export type WeddingImage = {
  src: string;
  alt: string;
};

export type TimelineIconName =
  | "church"
  | "wine"
  | "utensils"
  | "cake"
  | "camera"
  | "party";

export type TimelineEvent = {
  time: string;
  title: string;
  description: string;

  icon: TimelineIconName;
};

export type PaletteSwatch = {
  name: string;
  hex: string;
  avoid?: boolean;
};

export type WeddingContent = {
  couple: {
    partnerA: string;
    partnerB: string;
    dateLabel: string;
    welcome: string;
    invite: string;
    blessing: string;
    parents: {
      left: string[];
      right: string[];
    };
  };
  heroImage: WeddingImage;
  venue: {
    eyebrow: string;
    title: string;
    name: string;
    address: string;
    description: string;
    mapsUrl: string;
    wazeUrl: string;
    gallery: WeddingImage[];
  };
  timeline: {
    eyebrow: string;
    title: string;
    events: TimelineEvent[];
  };
  dressCode: {
    eyebrow: string;
    description: string;
    title: string;
    intro: string;
    men: string;
    women: string;
    avoidNote: string;
    images: WeddingImage[];
    colors: PaletteSwatch[];
  };
  gift: {
    eyebrow: string;
    title: string;
    message: string;
    phoneDisplay: string;
    nibDisplay: string;
    phoneRaw: string;
    qrValue: string;
  };
  rsvp: {
    title: string;
    label: string;
    message: string;
    cta: string;
    phoneDisplay: string;
    whatsappUrl: string;
  };
};
