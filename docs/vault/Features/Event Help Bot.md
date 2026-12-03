# Event Help Bot

Chat bot for TSEC 2026 entrants at `/api/tsec-bot`, Claude on Amazon Bedrock (`@anthropic-ai/bedrock-sdk`), default AWS credential chain.

- Code `src/lib/tsec-bot/`: `knowledge.ts` (event facts), `pii.ts` (redaction), `store.ts`, `admin-data.ts`.
- Storage: Payload collections BotTurns, BotReviews, BotAudit; global BotSettings (kill switch, spend cap).
- Monitoring at `/admin/bot`: logs, analyzer (checks answers against event facts), review, conversations, kill switch, spend cap.
- Env: `TSEC_BOT_MODEL`, `TSEC_BOT_AWS_REGION` (optional overrides).
- TSEC concluded; bot told entries are closed.
