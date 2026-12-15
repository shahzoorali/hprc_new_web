import Image from "next/image";

import { SectionHeading } from "@/components/ui/section-heading";

// Prospectus content for the HPRC Arena Polo Tournament, December 2026
// (club tournament edition polo-2026-12). Rendered inside
// <ClubTournamentRegistration>, between the summary cards and the entry form.

const PDF = "/documents/HPRC_Arena_Polo_Dec2026_Prospectus.pdf";
const WHATSAPP = "+91 91000 33323";
const WHATSAPP_URL = "https://wa.me/919100033323";
const EMAIL = "info@hprc.co.in";
const IMG = "/events/arena-polo-dec-2026";

const KEY_DATES: [string, string, string][] = [
  ["Sun 6 Dec", "Last date", "Entries close 6:00 PM"],
  ["Mon 7 Dec", "Team draw", "7:00 PM at the club"],
  ["Sun 20 Dec", "The Final", "6:30 PM · prize night"],
];

const PROGRAMME: [string, string, string][] = [
  ["Thursday", "17 December", "Opening night · Pool matches · 6:30 PM"],
  ["Friday", "18 December", "Pool matches · 6:30 PM"],
  ["Saturday", "19 December", "Pool matches · 6:30 PM"],
  ["Sunday", "20 December", "THE FINAL · 6:30 PM · prize distribution and dinner to follow"],
];

const PRACTICE: [string, string, string][] = [
  ["Tue 8 Dec", "6:00 – 7:30 PM", "Stick-and-ball · all entrants"],
  ["Thu 10 Dec", "6:00 – 7:30 PM", "Practice chukkers · by team"],
  ["Sat 12 Dec", "5:30 – 7:30 PM", "Practice chukkers · all teams · umpired"],
  ["Tue 15 Dec", "6:00 – 7:30 PM", "Practice chukkers · by team"],
  ["Wed 16 Dec", "6:00 – 7:00 PM", "Final stick-and-ball · pony allocation confirmed"],
];

const TEAMS = ["tigers", "warriors", "chargers", "artists", "devils", "titans"];

const PLAYING = [
  "Arena polo, three a side, under HPRC arena rules as applied in October.",
  "Pool matches: three chukkers of 6 minutes 30 seconds; the Final: four chukkers. The Committee may shorten chukkers on the day having regard to pony availability and welfare.",
  "If level at the end of the last chukker, 30 seconds of extra time; if still level in the Final, a sudden-death chukker. Pool matches may be drawn.",
  "Points: win 2, draw 1, loss 0. Tie-breaks in order: goal difference, goals scored, head-to-head, Committee decision. Pool winners meet in the Final.",
  "Ponies: own ponies or club horses (against valid chukker coupons). A pony may not play more than two consecutive chukkers. Veterinary and welfare decisions of the Committee are final.",
  "Equipment: helmet with chin strap fastened, knee guards and boots compulsory; face guards recommended. The team jersey, provided by the club, must be worn in all matches.",
];

const CARDS = [
  {
    title: "Yellow card — caution",
    tone: "border-gold-400 bg-gold-100/60",
    body: "For dangerous play (crossing the line, dangerous ride-off, hooking above the shoulder, dangerous use of the stick); dissent or arguing with an official; foul or abusive language; a deliberate or persistent foul; rough handling of a pony; or delaying play. Recorded by the referee and announced. The foul is penalised as normal; in addition the team concedes a 30-yard penalty (or the next higher penalty if one is already awarded).",
  },
  {
    title: "Red card — sent off",
    tone: "border-brand-500 bg-brand-50",
    body: "For a second yellow in the same match; violent conduct or striking an opponent, pony or official; deliberate dangerous play likely to injure; serious abuse of an official; or cruelty to a pony. The player leaves the ground immediately; the team plays short for the rest of that chukker and a named reserve may come on from the next; the opposing side is awarded a penalty 1. A red card carries an automatic one-match suspension. A second red card removes the player from the tournament and refers the matter to the Committee of the club.",
  },
  {
    title: "Repeat offenders and appeals",
    tone: "border-gray-300 bg-gray-50",
    body: "Three yellow cards across the tournament carry a one-match suspension; cards are not wiped between the pools and the Final. A red card or suspension may be appealed in writing to the Tournament Committee within one hour of the end of the match; the Committee rules before the player's next match. Yellow cards and on-ground decisions are not subject to appeal. The Committee's decision is final.",
  },
];

const AWARDS: [string, string][] = [
  ["Winners · Runners-up", "Trophy and medals"],
  ["Most Valuable Player", "Selected by the Tournament Committee"],
  ["Most Promising Young Player", "For a player in his or her first or second tournament"],
  ["Best Polo Pony", "For the pony of the tournament, received by the groom"],
  ["Top Scorer", "Most goals across the tournament"],
  ["Fair Play Award", "For the team with the best disciplinary record, on the referee's report"],
];

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto border border-brand-100 bg-white shadow-sm">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-brand-900 text-xs uppercase tracking-widest text-white">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-4 py-3 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-brand-50">
          {rows.map((r) => (
            <tr key={r.join()}>
              {r.map((c, i) => (
                <td
                  key={i}
                  className={`px-4 py-3 ${i === 0 ? "font-semibold text-brand-900" : "text-gray-700"}`}
                >
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ArenaPoloDec2026Content() {
  return (
    <div className="space-y-20">
      {/* Key dates, sponsor and downloads */}
      <section className="container max-w-5xl space-y-8">
        <div className="grid gap-4 sm:grid-cols-3">
          {KEY_DATES.map(([d, t, s]) => (
            <div key={t} className="border-t-4 border-brand-500 bg-white p-6 text-center shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-600">{t}</p>
              <p className="mt-2 font-display text-3xl font-bold text-brand-900">{d}</p>
              <p className="mt-1 text-sm text-gray-600">{s}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={PDF}
            className="bg-brand-900 px-6 py-3 text-sm font-bold tracking-widest text-white hover:bg-brand-800"
          >
            DOWNLOAD PROSPECTUS (PDF)
          </a>
          <a
            href="#register"
            className="border-2 border-brand-900 bg-white px-6 py-3 text-sm font-bold tracking-widest text-brand-900 hover:bg-brand-50"
          >
            ENTER ONLINE
          </a>
        </div>
        <div className="flex items-center justify-center gap-4">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-gray-500">
            Presented by
          </p>
          <Image
            src={`${IMG}/inhabit.png`}
            alt="Inhabit – The Inside Story"
            width={160}
            height={60}
            className="h-12 w-auto object-contain"
          />
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-gray-500">
            Sponsored by <span className="text-brand-900">Radha TMT</span>
          </p>
        </div>
      </section>

      {/* Intro + selection notice */}
      <section className="container max-w-3xl space-y-5 text-gray-700">
        <p className="text-lg leading-relaxed">
          The Hyderabad Polo &amp; Riding Club invites its members to enter the second edition of
          the HPRC Arena Polo Tournament, played under lights at the HPRC Arena from Thursday 17 to
          Sunday 20 December 2026. The inaugural edition in October drew six teams, ninety-two goals
          and a Final that went the full four chukkers; the tournament now takes its place as a
          regular feature of the club calendar.
        </p>
        <p className="leading-relaxed">
          Entries are individual. Players enter in their own name; the Tournament Committee ranks
          all entrants and forms six balanced teams by draw. The six teams keep their names, colours
          and logos from October, but their composition will be new, decided entirely by who signs
          up.
        </p>
        <div className="border-l-4 border-gold-500 bg-gold-100/60 p-5">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold-500">
            Selection notice
          </p>
          <p className="mt-2 font-semibold text-gray-900">
            Only players who take part in this tournament will be considered for HPRC&apos;s teams
            in the International Arena Polo Tournament — HPRC Club Cup.
          </p>
        </div>
      </section>

      {/* Programme */}
      <section className="container max-w-4xl space-y-6">
        <SectionHeading eyebrow="Dates and programme" title="Four nights under lights" />
        <Table head={["Day", "Date", "Programme"]} rows={PROGRAMME} />
        <p className="text-sm text-gray-600">
          Venue: HPRC Arena, Survey No. 177, Aziznagar Village, Gandipet, Moinabad, Hyderabad –
          500075. Fixtures are circulated with the team draw. In the event of weather disruption the
          Committee may reschedule matches, shorten chukkers or play more than two matches in an
          evening.
        </p>
      </section>

      {/* Teams */}
      <section className="bg-brand-900 py-16">
        <div className="container max-w-5xl space-y-10">
          <SectionHeading
            eyebrow="The teams"
            title="Six teams, drawn from who signs up"
            className="text-white"
          />
          <div className="grid grid-cols-3 gap-6 sm:grid-cols-6">
            {TEAMS.map((t) => (
              <div key={t} className="text-center">
                <div className="relative mx-auto aspect-square w-full max-w-[120px]">
                  <Image
                    src={`${IMG}/${t}.png`}
                    alt={t}
                    fill
                    sizes="120px"
                    className="object-contain"
                  />
                </div>
                <p className="mt-2 text-xs font-bold uppercase tracking-[0.25em] text-gold-400">
                  {t}
                </p>
              </div>
            ))}
          </div>
          <div className="grid gap-4 text-sm text-white/85 md:grid-cols-3">
            {[
              ["Category A", "Experienced"],
              ["Category B", "Intermediate"],
              ["Category C", "Developing / first or second tournament"],
            ].map(([c, d]) => (
              <div key={c} className="border border-white/20 bg-white/5 p-5">
                <p className="font-display text-xl font-bold text-white">{c}</p>
                <p className="mt-1">{d}</p>
              </div>
            ))}
          </div>
          <div className="space-y-3 text-sm leading-relaxed text-white/80">
            <p>
              All entries received by the closing date are reviewed by the Tournament Committee.
              Each player is ranked on playing ability (arena handicap where held, performance in
              the October tournament and in practice chukkers, and riding experience) and placed in
              one of the three categories.
            </p>
            <p>
              Teams are formed by random draw, one player from each category to each team, so that
              every side has a comparable spread of experience. Where entries in a category exceed
              six, the additional players are drawn as fourth members or named reserves; where a
              category falls short, the Committee balances the draw. The number of players per team
              (three, or three plus a reserve) is fixed once entries close.
            </p>
            <p>
              The draw is held on Monday 7 December in the presence of the Committee and any
              entrants who wish to attend. The Committee&apos;s ranking and the result of the draw
              are final; players may not swap teams.
            </p>
          </div>
        </div>
      </section>

      {/* Entry */}
      <section className="container max-w-4xl space-y-6">
        <SectionHeading eyebrow="Entry" title="Who may enter, and how" />
        <div className="grid gap-4 md:grid-cols-2">
          {[
            [
              "Who may enter",
              "Members of HPRC in good standing who hold, or are working towards, the club's arena polo clearance.",
            ],
            [
              "Entry fee",
              "₹5,000 per player, paid online with this form. It covers tournament organisation, officials, the team jersey and the prize night. It does not cover the use of club horses.",
            ],
            [
              "Club horses: chukker coupons",
              "Players who want club horses must hold valid chukker coupons, over and above the entry fee. Coupons are debited per chukker played on a club horse, in matches and in practice. Top up at the Polo Office before the draw. Players riding their own ponies do not need coupons.",
            ],
            [
              "Last date and withdrawal",
              "Sunday 6 December 2026, 6:00 PM. Late entries only if a place remains, at the Committee's discretion. Full refund if withdrawn before the team draw; no refund after the draw.",
            ],
          ].map(([t, d]) => (
            <div key={t} className="border border-brand-100 bg-white p-6 shadow-sm">
              <h3 className="font-display text-lg font-bold text-brand-900">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-700">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Practice */}
      <section className="container max-w-4xl space-y-6">
        <SectionHeading eyebrow="Preparation" title="Practice chukkers and stick-and-ball" />
        <Table head={["Date", "Time", "Session"]} rows={PRACTICE} />
        <p className="text-sm text-gray-600">
          Every entrant is expected to attend at least two sessions with their team. Club horses for
          practice are allotted against valid chukker coupons and must be booked with the Polo
          Office a day in advance. Players bringing their own ponies should inform the office for
          stabling and groom arrangements.
        </p>
      </section>

      {/* Playing conditions */}
      <section className="container max-w-3xl space-y-6">
        <SectionHeading eyebrow="Rules" title="Playing conditions" />
        <ul className="space-y-3">
          {PLAYING.map((r, i) => (
            <li key={i} className="flex gap-4 border-l-4 border-brand-500 bg-white p-4 shadow-sm">
              <span className="font-display font-bold text-brand-600">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-sm leading-relaxed text-gray-700">{r}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Officials and cards */}
      <section className="container max-w-4xl space-y-6">
        <SectionHeading eyebrow="Officials and conduct" title="The card system" />
        <p className="mx-auto max-w-3xl text-sm leading-relaxed text-gray-700">
          The Tournament Committee assigns, for the whole tournament, an on-ground (mounted) umpire,
          a referee, an official scorer and a timekeeper. The umpire controls play and awards all
          fouls and penalties. The referee sits at the scorer&apos;s table, acts as third man when
          the umpire requires a second opinion, keeps the record of cards and rules on any matter
          the umpire refers. In a dispute the referee&apos;s ruling is final on the night; only the
          Tournament Committee may review it afterwards.
        </p>
        <div className="grid gap-4 md:grid-cols-3">
          {CARDS.map((c) => (
            <div key={c.title} className={`border-t-4 p-5 ${c.tone}`}>
              <h3 className="font-display text-lg font-bold text-gray-900">{c.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-gray-700">{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Awards */}
      <section className="container max-w-4xl space-y-6">
        <SectionHeading eyebrow="Awards" title="Prize night, Sunday 20 December" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AWARDS.map(([t, d]) => (
            <div key={t} className="border border-brand-100 bg-white p-5 text-center shadow-sm">
              <p className="font-display text-lg font-bold text-brand-900">{t}</p>
              <p className="mt-1 text-sm text-gray-600">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="container max-w-3xl text-center text-sm text-gray-600">
        <p>
          The tournament is conducted by the Tournament Committee of the Hyderabad Polo &amp; Riding
          Club under the direction of the President. Enquiries: HPRC Polo Office · WhatsApp{" "}
          <a href={WHATSAPP_URL} className="font-semibold text-brand-700">
            {WHATSAPP}
          </a>{" "}
          ·{" "}
          <a href={`mailto:${EMAIL}`} className="font-semibold text-brand-700">
            {EMAIL}
          </a>
        </p>
      </section>
    </div>
  );
}
