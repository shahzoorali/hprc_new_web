# Results and News

- News, blogs, galleries, videos, newsletters (Hoofbeats), events listings and results live in [[Payload CMS]].
- Results: collections ResultSets/ResultClasses, import endpoint `src/endpoints/import-results.ts`, components `src/components/results/`. NQ results show scores/penalties without implied ranking.
- New articles are usually added via a seed script `scripts/seed-<topic>-news.ts` run with `npm run payload run` on prod (see [[Secrets and Env]] for env loading), plus images on S3 `media/*`.
- `src/lib/news.ts` keeps fallback data for listings.
- Homepage features/banners come from HomepageGlobal.
