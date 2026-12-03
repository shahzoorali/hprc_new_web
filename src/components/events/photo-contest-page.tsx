import Image from "next/image";
import Link from "next/link";

import { PhotoContestForm } from "@/components/events/photo-contest-form";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { type PhotoContest } from "@/content/photo-contest";

export function PhotoContestPage({ contest }: { contest: PhotoContest }) {
  const fee = `₹${contest.fee.toLocaleString("en-IN")}`;

  const keyDates = [
    ["Shoot", contest.shootDates, "The December polo tournament, and the club during riding hours"],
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
    ["Photograph", `The tournament from ${contest.shootDates}, and the club during riding hours.`],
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
    "For the safety of horses and riders: stay behind the arena boards and in the areas the club marks for photographers, do not use flash or drones, and follow the instructions of the umpires and club staff.",
    "The entry pass is for the entrant only and must be carried at the club. Entrants are at the club at their own risk and are responsible for their own equipment.",
    "The decision of the panel appointed by the club is final. The entry fee is not refundable.",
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
