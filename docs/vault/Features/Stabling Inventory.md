# Stabling Inventory

Horse stable boxes booked with event entries.

- `payment/InventoryManager.php`, `InventoryManagerCamp.php` (August camp), `InventoryManagerOctCamp.php` (October camp; TSEC + Oct NQ share it).
- Public availability: `payment/api/stabling-available*.php`.
- Rebuild ledgers from DB: `payment/scripts/rebuild_stabling_inventory.php`, `rebuild_oct_camp_inventory.php`.
- Oct camp capacity was 30 boxes 14–15 Oct, 20 from 16 Oct (2026).
- [[Admin Dashboard]] shows availability widgets and a ledger health/mismatch check.
- Past bug: `rebuildFromDB` excluded NQ_DATES stabling type and undercounted.
