# Event Registrations

Each equestrian event = a page under `src/app/(site)/events/<slug>/` + a PHP handler pair in [[PHP Payment App]] + a MySQL table + a Google Sheet.

| Prefix | Page | Notes |
| --- | --- | --- |
| `ec2026` | `equestrian-challenge-2026` | |
| `ecaug2026` | `2nd-equestrian-challenge-2026` | |
| `nq2026` | `nq-2026` | EFI fields; up to 2 age-proof files |
| `octNq2026` (table `oct_nq2026`) | `oct-nq-2026` | Horse 1/Horse 2 tagging; shared CCAvenue merchant |
| `tsec2026` | `telangana-state-championship-2026` | closed; feeds [[Event Help Bot]] |

Flow: form POST → RequestHandler (validate, upload proofs to `payment/uploads/<event>/`, insert row, redirect to CCAvenue or ₹0 bypass) → ResponseHandler (mark paid, email confirmation, webhook row to sheet after `fastcgi_finish_request()`).

- Registration on/off, fees, deadlines are **code flags** (e.g. `registrationOpen`), not CMS.
- Under-N classes include riders turning N this year.
- Sheets: [[Google Sheets Webhook]]. Adding an event: [[New Event Checklist]].
