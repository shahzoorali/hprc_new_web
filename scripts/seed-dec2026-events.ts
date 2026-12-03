// Lists the December 2026 events (HPRC Arena Polo Tournament, Amateur Polo Photography
// Contest) as open for registration so they appear on /events/upcoming.
//
// Run with:  npx payload run ./scripts/seed-dec2026-events.ts
//
// Idempotent: if the slug already exists the script updates the existing doc
// rather than creating a duplicate.
import config from "@payload-config";
import { getPayload } from "payload";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function withRetry<T>(label: string, fn: () => Promise<T>, attempts = 6): Promise<T> {
  let lastErr: unknown;
  for (let i = 1; i <= attempts; i++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      const msg = err instanceof Error ? err.message : String(err);
      const transient =
        /space quota|catalog changes|WriteConflict|TransientTransactionError|MaxTimeMSExpired|connection|timed out/i.test(
          msg,
        );
      if (!transient || i === attempts) break;
      const wait = 400 * 2 ** (i - 1);
      console.log(`    … ${label}: transient Atlas error, retry ${i}/${attempts - 1} in ${wait}ms`);
      await sleep(wait);
    }
  }
  throw lastErr;
}

const EVENTS = [
  {
    title: "HPRC Arena Polo Tournament — December 2026",
    slug: "hprc-arena-polo-tournament-december-2026",
    startDate: new Date("2026-12-17").toISOString(),
    dateLabel: "17 – 20 December 2026",
    venue: "HPRC Arena, Aziznagar",
    excerpt:
      "The second edition of the HPRC Arena Polo Tournament, four nights under lights with the Final on Sunday 20 December. Members enter as individuals; the Committee draws six balanced teams on 7 December. Entries close Sunday 6 December, 6:00 PM.",
    linkOverride: "/events/hprc-arena-polo-dec-26",
    registrationUrl: "/events/hprc-arena-polo-dec-26#register",
    cardImage: { imagePath: "/events/arena-polo-dec-2026/hero.jpg" },
  },
  {
    title: "HPRC Amateur Polo Photography Contest 2026",
    slug: "hprc-amateur-polo-photography-contest-2026",
    startDate: new Date("2026-12-17").toISOString(),
    dateLabel: "17 – 20 December 2026",
    venue: "HPRC Arena, Aziznagar",
    excerpt:
      "Photograph the polo, win the cover. Open to all amateurs with a camera or a phone: the top photograph becomes the cover of The Great Indian Chukker, Volume 03. Register by 16 December; submit up to ten photographs by 30 December.",
    linkOverride: "/events/polo-photography-contest-dec-26",
    registrationUrl: "/events/polo-photography-contest-dec-26#register",
    cardImage: { imagePath: "/events/arena-polo-2026/action2.jpg" },
  },
];

const run = async () => {
  const payload = await getPayload({ config });

  for (const ev of EVENTS) {
    const data = { ...ev, status: "registration-open" as const, featured: false, _status: "published" as const };
    const existing = await withRetry(ev.slug, () =>
      payload.find({ collection: "events", where: { slug: { equals: ev.slug } }, limit: 1, depth: 0, draft: true }),
    );
    if (existing.docs.length > 0) {
      await withRetry(ev.slug, () =>
        payload.update({ collection: "events", id: existing.docs[0].id, data }),
      );
      console.log(`~ updated  ${ev.title}`);
    } else {
      await withRetry(ev.slug, () => payload.create({ collection: "events", data }));
      console.log(`+ created  ${ev.title}`);
    }
  }

  console.log("Done.");
  process.exit(0);
};

await run();
