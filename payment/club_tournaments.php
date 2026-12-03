<?php
// Registry of HPRC club tournaments (members-only, individual players, fixed fee).
// One entry per edition, keyed by slug "{sport}-{YYYY}-{MM}". Every edition shares
// the `club_tournament_entries` table and the clubTournament*Handler.php pair; the
// form posts its slug in the hidden `tournament` field and everything else
// (name, dates, fee, redirect page) is looked up here server-side.
//
// To add the next edition: add an entry below, then add the matching entry in
// src/content/club-tournaments.ts and a thin page under src/app/(site)/events/.
// Keep `fee` and `registrationOpen` in sync with the TS file.

function club_tournaments() {
    return [
        'polo-2026-10' => [
            'name'             => 'HPRC Club Championship',
            'label'            => 'Polo Tournament',
            'sport'            => 'polo',
            'dates'            => '29th October to 1st November 2026',
            'fee'              => 5000,
            'registrationOpen' => true,
            'pagePath'         => '/events/hprc-club-championship-oct-26',
        ],
        'polo-2026-12' => [
            'name'              => 'HPRC Arena Polo Tournament',
            'label'             => 'December 2026',
            'sport'             => 'polo',
            'dates'             => '17th to 20th December 2026',
            'fee'               => 5000,
            'registrationOpen'  => true,
            // Entries close at this moment (IST); optional per edition.
            'registrationClose' => '2026-12-06 18:00:00',
            // Ask own ponies vs club horses (stored in `horses`).
            'askHorses'         => true,
            'pagePath'          => '/events/hprc-arena-polo-dec-26',
        ],
    ];
}

// Labels for the optional horses question (askHorses editions).
function club_tournament_horse_options() {
    return [
        'own'  => 'Own ponies',
        'club' => 'Club horses (chukker coupons)',
        'both' => 'Own ponies and club horses',
    ];
}

// True while the edition accepts entries (flag on and before registrationClose).
function club_tournament_is_open($t) {
    if (empty($t['registrationOpen'])) return false;
    if (!empty($t['registrationClose'])) {
        $tz = new DateTimeZone('Asia/Kolkata');
        return new DateTime('now', $tz) <= new DateTime($t['registrationClose'], $tz);
    }
    return true;
}

// Returns the edition config for a slug, or null if unknown.
function club_tournament($slug) {
    $all = club_tournaments();
    return isset($all[$slug]) ? $all[$slug] : null;
}
