# Payload CMS

Payload 3.88 (pinned), `@payloadcms/db-mongodb`, lexical rich text. Config `src/payload.config.ts`; admin at `/admin`, API at `/cms-api`.

- Collections (`src/collections/`): Albums, BlogPosts, Events, Facilities, GalleryCategories, Media, News, Newsletters, People, Programmes, ResultClasses, ResultSets, Users, VideoCategories, Videos; `bot/` BotAudit, BotReviews, BotTurns ([[Event Help Bot]]).
- Globals (`src/globals/`): About, BotSettings, Homepage, Hospitality, Membership, Navigation, SiteSettings.
- Blocks (`src/blocks/`): Embed, ImageGallery, Quote, RichText, event-blocks; renderers in `src/components/blocks/`.
- Hooks: `src/hooks/revalidate.ts` (cache revalidation). Endpoints: `src/endpoints/import-results.ts`, `result-class-index.ts`.
- Content seeding: `scripts/seed-*.ts` (news articles, events, results, galleries). See [[Results and News]].
- Migration phased 0–5; setup gotchas in `README.md`. See [[Payload CMS with MongoDB]].
- `npx payload run` on prod needs env extracted manually. See [[Secrets and Env]].
