// HPRC Amateur Polo Photography Contest. Display copy for the public pages.
// Server-side source of truth (fee, deadlines, open flag, max photos) is
// payment/photo_contest.php under the same slug; keep `fee` and the flags in sync.

export type PhotoContest = {
  slug: string;
  title: string;
  tagline: string;
  intro: string;
  shootDates: string;
  registerBy: string;
  submitBy: string;
  fee: number;
  maxPhotos: number;
  registrationOpen: boolean;
  submissionsOpen: boolean;
  pagePath: string;
  heroImage: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  days: string[];
};

export const photoContest: PhotoContest = {
  slug: "polo-photo-2026-12",
  title: "HPRC Amateur Polo Photography Contest 2026",
  tagline: "Photograph the polo. Win the cover.",
  intro:
    "For four days in December, the Hyderabad Polo & Riding Club opens its arena to photographers. Bring a camera or a phone, photograph the December polo tournament, and send us your best pictures. The top photograph becomes the cover of The Great Indian Chukker, Volume 03, with your name on it.",
  shootDates: "17 – 20 December 2026",
  registerBy: "Wednesday 16 December",
  submitBy: "Wednesday 30 December",
  fee: 1000,
  maxPhotos: 10,
  registrationOpen: true,
  submissionsOpen: true,
  pagePath: "/events/polo-photography-contest-dec-26",
  heroImage: "/events/arena-polo-2026/hero.jpg",
  contactName: "Affan Intekhab",
  contactPhone: "+91 81420 65655",
  contactEmail: "polo@hprc.co.in",
  days: ["Thu 17 Dec", "Fri 18 Dec", "Sat 19 Dec", "Sun 20 Dec", "Riding hours"],
};

export const PAYMENT_BASE = "https://hprc.in/payment";
