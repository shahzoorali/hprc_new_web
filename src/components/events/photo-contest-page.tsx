import Image from "next/image";
import Link from "next/link";

import { PhotoContestForm } from "@/components/events/photo-contest-form";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { type PhotoContest } from "@/content/photo-contest";

import { PhotoContestSponsor } from "./photo-contest-sponsor";

export function PhotoContestPage({ contest }: { contest: PhotoContest }) {
  const fee = `₹${contest.fee.toLocaleString("en-IN")}`;

  const keyDates = [
    [
      "Shoot",
      contest.shootDates,
      "Tournament matches, plus morning 6–9 am and evening 5–7 pm sessions",
    ],
    ["Register", `By ${contest.registerBy}`, "Online on this page, or at the club reception"],
    ["Submit", `By ${contest.submitBy}`, `Up to ${contest.maxPhotos} photographs, uploaded online`],
    ["Entry fee", fee, "For each photographer. Open to all"],
  ];

  const prizes = [
    {
      title: "The Cover",
      sub: "The Great Indian Chukker, Volume 03",
      body: "The top photograph is the cover picture of the club's magazine, with due credit to the photographer.",
      img: "/events/arena-polo-2026/action1.jpg",
    },
    {
      title: "The Awards",
      sub: "Presented at the prize distribution",
      body: "The three winners receive their awards at the prize distribution of the International Arena Polo Championship, January 2027.",
      img: "/events/arena-polo-2026/action2.jpg",
    },
    {
      title: "On Display & Online",
      sub: "At the club and on social media",
      body: "The top three photographs are displayed at the club. One picture from every participant is posted on HPRC social media, with credit.",
      img: "/events/arena-polo-2026/action3.jpg",
    },
  ];

  const steps = [
    [
      "Register",
      `Fill in the form below and pay the ${fee} entry fee online, or at the club reception, by ${contest.registerBy}.`,
    ],
    [
      "Collect your pass",
      "Your entry number is shown on screen and emailed to you. Collect your pass at the club reception.",
    ],
    [
      "Photograph",
      `The tournament from ${contest.shootDates}, and the morning and evening sessions. See When and where below.`,
    ],
    [
      "Submit",
      `Upload up to ${contest.maxPhotos} original photographs online with your entry number, by ${contest.submitBy}.`,
    ],
  ];

  const rules = [
    "The contest is open to all, members and non-members. It is for amateurs: people who do not earn their living from photography. Any camera or mobile phone may be used.",
    "Each photograph must be taken by the entrant, at HPRC, during the contest dates. Entrants under 18 need the consent of a parent or guardian.",
    "Submit the original, full-size files. Colour correction and cropping are allowed. Composites, added or removed elements and AI-generated images are not.",
    "The photographer keeps the copyright. By entering, you allow HPRC to display, print and publish the submitted photographs, with credit to you, in the magazine, on the website and social media, and at the club.",
    "For the safety of horses and riders: at the arena use the two FUJIFILM Corners; elsewhere stay in the areas the club staff show you and behind the arena boards during play. Do not use flash or drones, keep a safe distance from the horses, and follow the instructions of the umpires and club staff.",
    "The entry pass is for the entrant only and must be carried at the club. Entrants are at the club at their own risk and are responsible for their own equipment.",
    "The decision of the panel appointed by the club is final. The entry fee is not refundable.",
  ];

  const sessions = [
    ["Morning", "6:00 am to 9:00 am", "The morning sessions of the club's daily horse activity."],
    ["Evening", "5:00 pm to 7:00 pm", "The evening sessions at the club."],
    [
      "Arena polo matches",
      "During the tournament matches",
      "Action pictures of arena polo under floodlights.",
    ],
  ];

  const matchDays = [
    ["Thursday", "17 December", "Matches in the evening, under floodlights"],
    ["Friday", "18 December", "Matches in the evening, under floodlights"],
    ["Saturday", "19 December", "Matches in the evening, under floodlights"],
    ["Sunday", "20 December", "The Final"],
  ];

  return (
    <div className="space-y-20 pb-24">
      <div className="container pt-16">
        <PageHero
          eyebrow={`${contest.shootDates} · HPRC, Hyderabad`}
          title={contest.title}
          description={contest.tagline + " " + contest.intro}
          backgroundImage={contest.heroImage}
          actions={[
            { label: "Enter the contest", href: "#register" },
            { label: "Submit photographs", href: `${contest.pagePath}/submit`, variant: "outline" },
          ]}
        />
        <PhotoContestSponsor className="mt-8" />
      </div>

      <section className="container">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {keyDates.map(([k, v, d]) => (
            <div key={k} className="border border-brand-100 bg-white p-6 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-600">{k}</p>
              <p className="mt-3 font-display text-2xl font-bold text-brand-900">{v}</p>
              <p className="mt-2 text-sm text-gray-600">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container space-y-10">
        <SectionHeading eyebrow="What you can win" title="Three winners, one cover" />
        <div className="grid gap-6 md:grid-cols-3">
          {prizes.map((p) => (
            <article
              key={p.title}
              className="group overflow-hidden border border-brand-100 bg-white shadow-sm"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={p.img}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-900/80 to-transparent" />
                <h3 className="absolute bottom-4 left-5 font-display text-2xl font-bold text-white">
                  {p.title}
                </h3>
              </div>
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-500">
                  {p.sub}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-gray-700">{p.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-brand-900 py-16">
        <div className="container space-y-10">
          <SectionHeading eyebrow="How it works" title="Four steps" className="text-white" />
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([t, d], i) => (
              <li key={t} className="border border-white/20 bg-white/5 p-6">
                <span className="font-display text-4xl font-bold text-gold-400">{i + 1}</span>
                <h3 className="mt-3 text-lg font-bold text-white">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="when-and-where" className="container max-w-4xl scroll-mt-24 space-y-8">
        <SectionHeading eyebrow="For contestants" title="When and where to photograph" />
        <p className="text-gray-700">
          The subject is horses and polo: action pictures and polo-related pictures, such as horses
          being tacked up, horses being trained, and play during the matches. Come to the club
          during any of these sessions.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border border-brand-100 bg-white text-left text-sm">
            <thead className="bg-brand-900 text-white">
              <tr>
                <th scope="col" className="p-3">
                  Session
                </th>
                <th scope="col" className="p-3">
                  Time
                </th>
                <th scope="col" className="p-3">
                  What you can photograph
                </th>
              </tr>
            </thead>
            <tbody>
              {sessions.map(([a, b, c]) => (
                <tr key={a} className="border-t border-brand-100">
                  <th scope="row" className="p-3 font-semibold text-brand-900">
                    {a}
                  </th>
                  <td className="p-3">{b}</td>
                  <td className="p-3 text-gray-700">{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="font-display text-xl font-bold text-brand-900">
          Match schedule:{" "}
          <Link href="/events/hprc-arena-polo-dec-26" className="underline">
            HPRC Arena Polo Tournament
          </Link>
          , 17 to 20 December
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full border border-brand-100 bg-white text-left text-sm">
            <caption className="sr-only">Match schedule, 17 to 20 December</caption>
            <thead className="bg-brand-900 text-white">
              <tr>
                <th scope="col" className="p-3">
                  Day
                </th>
                <th scope="col" className="p-3">
                  Date
                </th>
                <th scope="col" className="p-3">
                  In the arena
                </th>
              </tr>
            </thead>
            <tbody>
              {matchDays.map(([d, dt, w]) => (
                <tr key={d} className="border-t border-brand-100 ">
                  <th scope="row" className="p-3 font-semibold text-brand-900">
                    {d}
                  </th>
                  <td className="p-3">{dt}</td>
                  <td
                    className={`p-3 ${w === "The Final" ? "font-bold text-brand-700" : "text-gray-700"}`}
                  >
                    {w}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-gray-600">
          Six club teams play: Tigers, Artists, Warriors, Devils, Chargers and Titans.
        </p>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="border-l-4 border-gold-400 bg-white p-6 shadow-sm">
            <h3 className="font-bold text-brand-900">Where to stand</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-gray-700">
              <li>
                At the arena, use the two <strong>FUJIFILM Corners</strong>, the vantage points set
                aside for contest photographers.
              </li>
              <li>
                Elsewhere in the club, stay in the areas the club staff show you, and behind the
                arena boards during play.
              </li>
            </ul>
          </div>
          <div className="border-l-4 border-brand-500 bg-white p-6 shadow-sm">
            <h3 className="font-bold text-brand-900">Please remember</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-gray-700">
              <li>Carry your contest entry pass.</li>
              <li>No flash or drones. Keep a safe distance from the horses.</li>
              <li>Follow the instructions of the umpires and club staff.</li>
              <li>
                Upload up to {contest.maxPhotos} photographs by {contest.submitBy} on the{" "}
                <Link href={`${contest.pagePath}/submit`} className="font-semibold text-brand-700">
                  submission page
                </Link>
                . For help, call {contest.contactName}, {contest.contactPhone}.
              </li>
            </ul>
          </div>
        </div>
        <p className="text-sm">
          <a
            href="/documents/HPRC_Photography_Contest_Note_to_Contestants.pdf"
            target="_blank"
            rel="noopener"
            className="font-semibold text-brand-700 underline"
          >
            Download the club&apos;s note to contestants (PDF)
          </a>
        </p>
      </section>

      <section className="container max-w-3xl space-y-8">
        <SectionHeading eyebrow="Rules" title="Please read before you enter" />
        <ul className="space-y-4">
          {rules.map((r, i) => (
            <li key={i} className="flex gap-4 border-l-4 border-brand-500 bg-white p-5 shadow-sm">
              <span className="font-display text-lg font-bold text-brand-600">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-sm leading-relaxed text-gray-700">{r}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="register" className="container max-w-3xl scroll-mt-24">
        <PhotoContestForm contest={contest} />
      </section>

      <section className="container max-w-3xl text-center text-sm text-gray-600">
        <p>
          Questions and queries: {contest.contactName},{" "}
          <a
            href={`tel:${contest.contactPhone.replace(/\s/g, "")}`}
            className="font-semibold text-brand-700"
          >
            {contest.contactPhone}
          </a>{" "}
          · Already registered?{" "}
          <Link href={`${contest.pagePath}/submit`} className="font-semibold text-brand-700">
            Submit your photographs
          </Link>
        </p>
      </section>
    </div>
  );
}
