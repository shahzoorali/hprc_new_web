# New Event Checklist

Pattern used for every 2026 event (copy the latest similar one, e.g. `oct-nq-2026`):

1. Page `src/app/(site)/events/<slug>/` (form, prospectus PDF in `public/`, `registrationOpen` flag).
2. `payment/<prefix>RequestHandler.php` + `ResponseHandler.php`; fix hard-coded event name/dates in emails.
3. SQL table in `payment/sql/<prefix>.sql`, create on prod MySQL.
4. Uploads folder; add it to `view_proof.php` and `api/admin/document.php` search lists.
5. Map in `payment/api/admin/_event_maps.php` for [[Admin Dashboard]].
6. Stabling: wire to the right InventoryManager ([[Stabling Inventory]]).
7. Sheet + webhook — [[Google Sheets Webhook]].
8. List on `/events/upcoming` via CMS Events; later move to past and publish results ([[Results and News]]).

Club tournaments use [[Club Tournaments]] instead.
