# Google Sheets Webhook

Each event's handlers POST one row per entry to an Apps Script Web App `/exec` URL bound to that event's sheet. Both Request and Response handlers must use the same URL.

- Web App access must be **"Anyone"** (not "Anyone with Google account") or rows are silently dropped.
- Copying a sheet doesn't copy a deployment — Deploy → New deployment.
- Editing a deployment (New version) keeps the URL.
- Test with PHP curl + `CURLOPT_FOLLOWLOCATION`; plain `curl -X POST` gives a false 405.
- doPost should map by header names. Payload keys: name, dob, mobile, email, events, eventHorses, stabling*, amount, tracking_id, ageProofLink(2), edition, + event-specific.
