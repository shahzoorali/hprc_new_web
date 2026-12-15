import DE from "country-flag-icons/react/3x2/DE";
import FR from "country-flag-icons/react/3x2/FR";
import IN from "country-flag-icons/react/3x2/IN";
import LU from "country-flag-icons/react/3x2/LU";
import US from "country-flag-icons/react/3x2/US";
import Image from "next/image";
import Link from "next/link";
import React from "react";

import { CountryBadge } from "@/components/ui/country-badge";
import { HeroVideo } from "@/components/ui/hero-video";
import { eventsContent } from "@/content/events";
import { worldArenaPoloChampionship2026 } from "@/content/world-arena-polo-championship-2026";
import { getNewsArticles } from "@/lib/news";
import { getHomeContent } from "@/lib/site";

const countryFlagComponents: Record<
  string,
  React.ComponentType<{ className?: string; title?: string }>
> = {
  USA: US,
  IND: IN,
  GER: DE,
  FRA: FR,
  LUX: LU,
};

export default async function HomePage() {
  const homeContent = await getHomeContent();
  const newsArticles = await getNewsArticles(3);
  const heroSlide = homeContent.heroSlides[0];
  const featuredEvent = worldArenaPoloChampionship2026;

  return (
    <div className="min-h-screen">
      {/* Elegant Hero Section with Video */}
      <HeroVideo
        videoUrl={heroSlide.video || ""}
        fallbackImage={heroSlide.image}
        imageAlt={heroSlide.imageAlt}
      />

      {/* December 2026 at HPRC — Arena Polo Tournament + Photography Contest */}
      <section className="relative overflow-hidden bg-gradient-to-br from-neutral-950 via-brand-900 to-neutral-950 py-16 text-white sm:py-20">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-brand-500/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-gold-400/10 blur-3xl" />
        </div>
        <div className="container relative z-10 space-y-10">
          <div className="mx-auto max-w-2xl space-y-3 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-400 font-display">
              December 2026 at HPRC
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight font-display sm:text-4xl lg:text-5xl">
              Four nights of polo under lights
            </h2>
            <p className="text-sm text-white/75 sm:text-base font-body">
              17 – 20 December · HPRC Arena, Aziznagar. Play in it, or photograph it.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* HPRC Arena Polo Tournament — December 2026 */}
            <article className="group relative overflow-hidden rounded-3xl border border-white/15 bg-white/5 shadow-2xl backdrop-blur-md">
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src="/events/arena-polo-dec-2026/hero.jpg"
                  alt="Arena polo under lights at HPRC"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/30 to-transparent" />
                <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/20 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-300 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Entries open · Members
                </span>
                <div className="absolute bottom-4 left-5 right-5 flex gap-2">
                  {["tigers", "warriors", "chargers", "artists", "devils", "titans"].map((t) => (
                    <div key={t} className="relative h-10 w-10 sm:h-12 sm:w-12">
                      <Image
                        src={`/events/arena-polo-dec-2026/${t}.png`}
                        alt={t}
                        fill
                        sizes="48px"
                        className="object-contain drop-shadow-lg"
                      />
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-4 p-6 sm:p-8">
                <h3 className="text-2xl font-bold font-display sm:text-3xl">
                  HPRC Arena Polo Tournament
                </h3>
                <p className="text-sm leading-relaxed text-white/80 font-body">
                  The second edition, 17 – 20 December, Final on Sunday 20 December. Enter as an
                  individual; the Committee draws six balanced teams on 7 December. ₹5,000 per
                  player, jersey included.
                </p>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
                  Entries close Sunday 6 December, 6:00 PM
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Link
                    href="/events/hprc-arena-polo-dec-26#register"
                    className="inline-flex items-center justify-center rounded-2xl bg-brand-500 px-6 py-3 text-sm font-bold text-white shadow-xl shadow-brand-500/30 transition-all hover:-translate-y-0.5 hover:bg-brand-600 font-display"
                  >
                    Enter the Tournament
                  </Link>
                  <Link
                    href="/events/hprc-arena-polo-dec-26"
                    className="inline-flex items-center justify-center rounded-2xl border border-white/20 bg-white/10 px-6 py-3 text-sm font-bold text-white transition-all hover:bg-white/20 font-display"
                  >
                    Prospectus
                  </Link>
                </div>
              </div>
            </article>

            {/* HPRC Amateur Polo Photography Contest 2026 */}
            <article className="group relative overflow-hidden rounded-3xl border border-white/15 bg-white/5 shadow-2xl backdrop-blur-md">
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src="/events/arena-polo-2026/action2.jpg"
                  alt="Polo action at HPRC"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/30 to-transparent" />
                <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/20 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-gold-200 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
                  Open to all · Amateurs
                </span>
                <p className="absolute bottom-4 left-5 right-5 text-lg font-semibold italic text-white font-accent sm:text-xl">
                  Photograph the polo. Win the cover.
                </p>
              </div>
              <div className="space-y-4 p-6 sm:p-8">
                <h3 className="text-2xl font-bold font-display sm:text-3xl">
                  Polo Photography Contest
                </h3>
                <p className="text-sm leading-relaxed text-white/80 font-body">
                  Bring a camera or a phone and shoot the tournament. The top photograph becomes the
                  cover of The Great Indian Chukker, Volume 03. ₹1,000 per photographer; up to ten
                  photographs by 30 December.
                </p>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
                  Register by Wednesday 16 December
                </p>
                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/60">
                    Official sponsor
                  </span>
                  <span className="rounded bg-white px-2 py-1">
                    <Image
                      src="/events/photo-contest-2026/fujifilm.png"
                      alt="Fujifilm"
                      width={800}
                      height={270}
                      className="h-7 w-auto object-contain"
                    />
                  </span>
                </div>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Link
                    href="/events/polo-photography-contest-dec-26#register"
                    className="inline-flex items-center justify-center rounded-2xl bg-brand-500 px-6 py-3 text-sm font-bold text-white shadow-xl shadow-brand-500/30 transition-all hover:-translate-y-0.5 hover:bg-brand-600 font-display"
                  >
                    Enter the Contest
                  </Link>
                  <Link
                    href="/events/polo-photography-contest-dec-26"
                    className="inline-flex items-center justify-center rounded-2xl border border-white/20 bg-white/10 px-6 py-3 text-sm font-bold text-white transition-all hover:bg-white/20 font-display"
                  >
                    Rules and Prizes
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Featured Headline Article - HPRC International Tour 2026 (Spain & USA) */}
      <section className="relative overflow-hidden bg-slate-950 py-16 sm:py-24 lg:py-28 border-b border-white/10">
        <div className="absolute inset-0 opacity-15">
          <Image
            src="https://s3.ap-south-1.amazonaws.com/hprc.in/media/gallery/tour2026/team_mounted.jpg"
            alt="HPRC International Tour 2026"
            fill
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" />
        </div>

        {/* Ambient glows */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="container relative z-10">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Content Side */}
            <div className="lg:col-span-7 text-white space-y-6 sm:space-y-8">
              <div className="inline-flex items-center gap-2 sm:gap-3 bg-brand-500/20 backdrop-blur-md border border-brand-400/30 px-3 sm:px-5 py-2 sm:py-2.5 rounded-full">
                <span className="h-2 w-2 bg-brand-400 animate-ping rounded-full" />
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-brand-300 font-display">
                  International Tour · Autumn 2026
                </span>
              </div>

              <div className="space-y-4">
                <h2 className="text-[clamp(2.2rem,5vw,3.75rem)] font-extrabold leading-[1.08] font-display tracking-tight text-white">
                  Flying the Flag in{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 via-amber-300 to-brand-400">
                    Spain &amp; USA
                  </span>
                </h2>
                <p className="text-base sm:text-lg text-white/85 leading-relaxed font-light font-body max-w-2xl">
                  HPRC India embarks on a historic two-country international tour taking on Madrid
                  Polo Club and Commonwealth Polo Club (Kentucky) — the club&apos;s third overseas
                  outing and the latest step in positioning Hyderabad as a premier global polo
                  destination.
                </p>
              </div>

              {/* Tournament Fixture Badges */}
              <div className="flex flex-wrap items-center gap-6 sm:gap-10 pt-2 pb-2">
                <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl px-5 py-3 backdrop-blur-md shadow-lg">
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0">
                    <Image
                      src="https://s3.ap-south-1.amazonaws.com/hprc.in/media/gallery/tour2026/fx_spain.png"
                      alt="HPRC India vs Madrid Polo Club"
                      fill
                      className="object-contain"
                      sizes="80px"
                    />
                  </div>
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-brand-400 font-display">
                      Leg 1 · Spain
                    </span>
                    <span className="text-sm sm:text-base font-bold text-white font-display">
                      Madrid Polo Club
                    </span>
                    <span className="block text-xs text-white/60 font-body">26 – 27 September</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl px-5 py-3 backdrop-blur-md shadow-lg">
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0">
                    <Image
                      src="https://s3.ap-south-1.amazonaws.com/hprc.in/media/gallery/tour2026/fx_usa.png"
                      alt="HPRC Polo vs Commonwealth Polo"
                      fill
                      className="object-contain"
                      sizes="80px"
                    />
                  </div>
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-amber-400 font-display">
                      Leg 2 · USA
                    </span>
                    <span className="text-sm sm:text-base font-bold text-white font-display">
                      Commonwealth Polo
                    </span>
                    <span className="block text-xs text-white/60 font-body">
                      3 October · Under Lights
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/events/news/hprc-international-tour-2026-spain-usa"
                  className="group inline-flex items-center justify-center gap-3 bg-brand-500 hover:bg-brand-600 px-8 py-4 text-base font-bold text-white shadow-2xl transition-all duration-300 hover:shadow-brand-500/30 hover:-translate-y-1 font-display rounded-full border border-white/10"
                >
                  <span>Read Full Article &amp; Coverage</span>
                  <svg
                    className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </Link>

                <Link
                  href="/events/news"
                  className="inline-flex items-center justify-center border border-white/20 bg-white/5 backdrop-blur-md px-7 py-4 text-base font-bold text-white transition-all duration-300 hover:bg-white/10 hover:border-white/40 font-display rounded-full hover:-translate-y-1"
                >
                  All News
                </Link>
              </div>
            </div>

            {/* Media Card Side */}
            <div className="lg:col-span-5">
              <Link
                href="/events/news/hprc-international-tour-2026-spain-usa"
                className="group block relative rounded-[2.5rem] overflow-hidden border border-white/15 shadow-2xl transition-all duration-500 hover:shadow-brand-500/20 hover:border-brand-400/40"
              >
                <div className="aspect-[4/3] sm:aspect-[16/11] relative">
                  <Image
                    src="https://s3.ap-south-1.amazonaws.com/hprc.in/media/gallery/tour2026/team_standing.jpg"
                    alt="Saif Attari, Chaitania R. Kumar and Arsalan Khan in HPRC India kit"
                    fill
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                </div>

                <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8">
                  <div className="bg-slate-900/90 backdrop-blur-md border border-white/10 rounded-2xl p-5 shadow-2xl">
                    <p className="text-xs font-bold uppercase tracking-widest text-brand-400 font-display mb-1">
                      The Touring Side
                    </p>
                    <p className="text-base font-bold text-white font-display">
                      Chaitania R. Kumar · Arsalan Khan · Saif Attari · Akash Reddy
                    </p>
                    <p className="text-xs text-white/60 font-body mt-1">
                      Click to explore match reports, fixtures &amp; photo gallery →
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Events Section - Sophisticated Design */}
      <section
        className="bg-gradient-elegant py-16 sm:py-20 lg:py-28 lg:py-32"
        aria-labelledby="events-heading"
      >
        <div className="container">
          <div className="text-center mb-12 sm:mb-16 lg:mb-20">
            <h2
              id="events-heading"
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-brand-900 mb-4 sm:mb-6 leading-[1.15] font-display tracking-tight"
            >
              A Wide Range of Events
              <span className="block mt-1 sm:mt-2 text-brand-500">For Everyone</span>
            </h2>
            <div className="mx-auto flex items-center justify-center gap-3 sm:gap-4">
              <span className="h-px w-8 sm:w-12 bg-brand-300"></span>
              <span className="h-px w-8 sm:w-12 bg-brand-300"></span>
              <span className="h-px w-8 sm:w-12 bg-brand-500"></span>
            </div>
          </div>

          {/* Sophisticated Cards Layout */}
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 list-none p-0 m-0">
            {homeContent.events.map((event, index) => {
              // Use actual images from the project
              const eventImages = [
                "/documents/gallery/events/cross-country-2015/001.jpg", // Learn Riding - using cross-country training image
                "/documents/gallery/events/hprc-sport-complex/01.jpg", // Weekend Getaway - using facility image
                "/documents/gallery/chukkers/cha4.jpeg", // Banquet Hall - using Chukkers event space image
                "/documents/gallery/events/hprc-international-arena-polo-championship/001.jpeg", // Polo - using polo championship image
                "/documents/gallery/tennis/001.jpeg", // Sports Center - using sports facility image
                "/documents/gallery/chukkers/cha01.jpeg", // Restaurants - using Chukkers restaurant image
              ];

              const animationDelay = index * 0.15;

              return (
                <li
                  key={index}
                  className="opacity-0 animate-fade-in-up"
                  style={{
                    animationDelay: `${animationDelay}s`,
                  }}
                >
                  <Link
                    href={event.href}
                    className="group relative block overflow-hidden  shadow-lg transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-4"
                  >
                    {/* Elegant Image */}
                    <div className="relative h-56 sm:h-64 lg:h-72 overflow-hidden">
                      <Image
                        src={eventImages[index]}
                        alt={event.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      {/* Sophisticated Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-900/90 via-brand-900/50 to-brand-900/20 transition-opacity duration-500 group-hover:from-brand-900/95"></div>
                    </div>

                    {/* Elegant Text Overlay */}
                    <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-7 text-white">
                      <div className="space-y-3 transform transition-transform duration-500 group-hover:translate-y-[-8px]">
                        <h4 className="text-xl sm:text-2xl lg:text-3xl font-bold leading-tight font-display tracking-tight">
                          {event.title}
                        </h4>
                        <div className="flex items-center gap-3 opacity-90 group-hover:opacity-100 transition-opacity duration-300">
                          <span className="text-sm sm:text-base font-medium tracking-wide font-body">
                            Learn More
                          </span>
                          <div className="h-px w-8 bg-white/50"></div>
                          <svg
                            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M17 8l4 4m0 0l-4 4m4-4H3"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Explore Section - Refined Design */}
      <section
        className="bg-white py-16 sm:py-20 lg:py-28 lg:py-32"
        aria-labelledby="explore-heading"
      >
        <div className="container">
          <div className="text-center mb-12 sm:mb-16 lg:mb-20 max-w-4xl mx-auto">
            <h2
              id="explore-heading"
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-brand-900 mb-6 sm:mb-8 leading-[1.15] font-display tracking-tight"
            >
              Explore HPRC
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 leading-relaxed font-light max-w-2xl mx-auto font-body">
              Discover a 10-acre equestrian estate where riders, athletes, and families come
              together for polo, riding programmes, sports, dining, and celebrations.
            </p>
          </div>
          <div className="mt-8 sm:mt-12 lg:mt-16 grid gap-6 sm:gap-8 md:gap-10 lg:gap-12 md:grid-cols-2 lg:grid-cols-3">
            {homeContent.pillars.map((pillar, index) => {
              // Use actual images from the project
              const pillarImages = [
                "/documents/gallery/events/hprc-international-arena-polo-championship/001.jpeg", // Riding & Polo
                "/documents/gallery/tennis/001.jpeg", // Sports Centre
                "/documents/gallery/chukkers/cha01.jpeg", // Hospitality
              ];
              return (
                <Link
                  key={pillar.title}
                  href={pillar.href ?? "#"}
                  className="group relative overflow-hidden rounded-[2.5rem] bg-white shadow-xl border border-gray-100 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 hover:border-brand-200 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:ring-offset-4"
                >
                  {/* Elegant Image */}
                  <div className="relative h-64 sm:h-72 overflow-hidden">
                    <Image
                      src={pillarImages[index]}
                      alt={pillar.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                    <div className="absolute right-0 top-0 h-40 w-40 sm:h-48 sm:w-48  bg-gradient-to-br from-brand-500/20 to-brand-500/5 transition-all duration-700 group-hover:scale-150"></div>
                  </div>

                  {/* Elegant Content */}
                  <div className="p-5 sm:p-7 lg:p-9 bg-white relative">
                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-brand-900 mb-3 sm:mb-4 leading-tight font-display tracking-tight">
                      {pillar.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm sm:text-base lg:text-lg font-light mb-4 sm:mb-6 font-body">
                      {pillar.description}
                    </p>
                    <span className="inline-flex items-center text-xs sm:text-sm lg:text-base font-semibold text-brand-500 group-hover:text-brand-600 transition-colors duration-300 tracking-wide font-display">
                      Explore
                      <svg
                        className="ml-2 sm:ml-3 lg:ml-4 h-4 sm:h-5 lg:h-6 w-4 sm:w-5 lg:w-6 transition-transform duration-300 group-hover:translate-x-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* News Section - Refined Design */}
      {newsArticles.length > 0 && (
        <section
          className="bg-gradient-elegant py-16 sm:py-20 lg:py-28 lg:py-32"
          aria-labelledby="news-heading"
        >
          <div className="container">
            <div className="text-center mb-12 sm:mb-16 lg:mb-20 max-w-4xl mx-auto">
              <h2
                id="news-heading"
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-brand-900 mb-6 sm:mb-8 leading-[1.15] font-display tracking-tight"
              >
                In The Press
              </h2>
              <p className="text-base sm:text-lg lg:text-xl text-gray-600 leading-relaxed font-light max-w-2xl mx-auto font-body">
                Latest news coverage and press releases about HPRC tournaments, achievements, and
                events
              </p>
            </div>
            <div className="mt-8 sm:mt-12 lg:mt-16 grid gap-4 sm:gap-6 lg:gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
              {newsArticles.map((article, index) => {
                const imageUrl =
                  article.imageUrl ||
                  "https://images.unsplash.com/photo-1551963831-b3b1ca40c98e?w=600&q=80";
                return (
                  <article
                    key={index}
                    className="group relative overflow-hidden  bg-white shadow-xl border border-gray-100 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2"
                  >
                    <div className="relative h-56 overflow-hidden">
                      <Image
                        src={imageUrl}
                        alt={article.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20"></div>
                      {article.category && (
                        <div className="absolute top-5 left-5">
                          <span className="inline-flex items-center  bg-brand-500 px-4 py-2 text-[11px] font-bold text-white tracking-wide uppercase font-display shadow-lg">
                            {article.category}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="p-7 relative z-10">
                      <div className="flex items-center gap-2.5 text-xs text-gray-500 mb-3">
                        <time dateTime={article.date} className="font-medium font-body">
                          {article.date}
                        </time>
                        <span className="w-1 h-1  bg-gray-300"></span>
                        <span className="font-semibold font-body">{article.source}</span>
                      </div>
                      <h3 className="text-lg font-bold text-brand-900 mb-3 leading-tight line-clamp-2 font-display tracking-tight">
                        {article.title}
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed mb-5 line-clamp-2 font-light font-body">
                        {article.excerpt}
                      </p>
                      <a
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-sm font-bold text-brand-500 hover:text-brand-600 transition-colors group/link font-display tracking-wide"
                      >
                        Read Article
                        <svg
                          className="ml-2 h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                          />
                        </svg>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
            <div className="mt-16 text-center">
              <Link
                href="/events/news"
                className="inline-flex items-center  bg-brand-500 px-10 py-4 text-base font-bold text-white shadow-xl shadow-brand-500/30 transition-all duration-300 hover:bg-brand-600 hover:shadow-2xl hover:-translate-y-1 font-display tracking-wide"
              >
                View All News
                <svg
                  className="ml-3 h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Sophisticated CTA Section */}
      <section
        className="relative py-16 sm:py-20 lg:py-28 lg:py-32 overflow-hidden"
        aria-labelledby="cta-heading"
      >
        {/* Elegant Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/documents/gallery/events/hprc-international-arena-polo-championship/001.jpeg"
            alt="Polo event"
            fill
            className="object-cover"
            quality={50}
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-brand-600/97 via-brand-700/97 to-brand-600/97"></div>
          {/* Elegant texture overlay */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
              backgroundSize: "24px 24px",
            }}
          ></div>
        </div>
        <div className="container text-center relative z-10 max-w-5xl mx-auto">
          <h2
            id="cta-heading"
            className="mb-6 sm:mb-8 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white font-display tracking-tight"
          >
            {homeContent.spotlight.title}
          </h2>
          <p className="mx-auto mt-4 sm:mt-6 max-w-3xl text-base sm:text-lg lg:text-xl text-white/95 leading-relaxed font-light font-body">
            {homeContent.spotlight.description}
          </p>
          <Link
            href={homeContent.spotlight.cta.href}
            className="mt-8 sm:mt-12 inline-flex items-center justify-center  bg-white px-8 sm:px-10 lg:px-12 py-3.5 sm:py-4 lg:py-5 text-sm sm:text-base lg:text-lg font-bold text-brand-500 shadow-2xl transition-all duration-300 hover:bg-gray-50 hover:shadow-[0_35px_60px_-15px_rgba(255,255,255,0.3)] hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-4 font-display tracking-wide"
          >
            {homeContent.spotlight.cta.label}
            <svg
              className="ml-2 sm:ml-3 h-4 sm:h-5 w-4 sm:w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
}
