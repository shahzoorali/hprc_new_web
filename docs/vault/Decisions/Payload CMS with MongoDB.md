# Payload CMS with MongoDB

- **Date:** 2026-08-31 (branch `feat/payload-cms`, since merged to master)
- **Decision:** Move 78 hand-coded pages + `src/content/*.ts` to Payload 3 embedded in the Next app, MongoDB Atlas M0 ap-south-1. Block builder (~16 blocks from existing UI components), phased, pixel-identical.
- **Why:** editors manage content without code; user chose Mongo over a Postgres recommendation.
- **Consequence:** no Atlas snapshots → [[Backups and Cron]]. See [[Payload CMS]].
