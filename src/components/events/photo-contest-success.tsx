"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

import { PageHero } from "@/components/ui/page-hero";
import { type PhotoContest } from "@/content/photo-contest";

import { PhotoContestSponsor } from "./photo-contest-sponsor";

function Content({ contest }: { contest: PhotoContest }) {
  const sp = useSearchParams();
  const status = sp.get("status");
  const entryNo = sp.get("entry_no");
  const trackingId = sp.get("tracking_id");
  const amount = sp.get("amount");
  const paid = status === "Success" || status === "Successful";
  const reception = status === "reception";
  const ok = paid || reception;

  const heading = paid ? "Entry Confirmed!" : reception ? "Entry Received" : "Payment Status";
  const message = paid
    ? "Your entry is confirmed and a confirmation email is on its way. Collect your pass at the HPRC reception."
    : reception
      ? `Please pay the ₹${contest.fee.toLocaleString("en-IN")} entry fee at the HPRC reception by ${contest.registerBy}. Your entry is confirmed, and your pass issued, when the fee is received.`
      : "The payment didn't go through. Please try again, or choose to pay at the club reception.";

  return (
    <div className="space-y-16 pb-24">
      <div className="container pt-16">
        <PageHero
          eyebrow={`${contest.title} · ${contest.shootDates}`}
          title={heading}
          description={contest.tagline}
          backgroundImage={contest.heroImage}
        />
        <PhotoContestSponsor className="mt-8" />
      </div>

      <section className="container mx-auto max-w-2xl space-y-8 text-center">
        <div
          className={`border p-8 shadow-xl md:p-12 ${ok ? "border-brand-100 bg-white" : "border-red-200 bg-red-50"}`}
        >
          {entryNo && ok && (
            <>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-600">
                Your entry number
              </p>
              <p className="mt-2 font-display text-5xl font-bold text-brand-900">{entryNo}</p>
              <p className="mt-2 text-xs text-gray-500">
                Keep this number. You need it to collect your pass and to submit photographs.
              </p>
            </>
          )}
          <p className="mt-6 text-lg text-gray-700">{message}</p>
          {ok && (
            <p className="mt-4 text-sm text-gray-600">
              Shooting sessions, the match schedule and the FUJIFILM Corners:{" "}
              <Link
                href={`${contest.pagePath}#when-and-where`}
                className="font-semibold text-brand-700 underline"
              >
                when and where to photograph
              </Link>
              .
            </p>
          )}

          {paid && (trackingId || amount) && (
            <div className="mt-8 flex flex-col gap-3 border bg-gray-50 p-6 text-left text-sm text-gray-800">
              <div className="flex justify-between border-b pb-2">
                <span className="font-bold">Amount paid</span>
                <span>₹{amount}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-bold">Transaction ID</span>
                <span>{trackingId || "N/A"}</span>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          {!ok && (
            <Link
              href={`${contest.pagePath}#register`}
              className="inline-flex items-center justify-center bg-brand-900 px-8 py-4 text-sm font-bold tracking-widest text-white hover:bg-brand-800"
            >
              TRY AGAIN
            </Link>
          )}
          {paid && (
            <Link
              href={`${contest.pagePath}/submit`}
              className="inline-flex items-center justify-center bg-brand-900 px-8 py-4 text-sm font-bold tracking-widest text-white hover:bg-brand-800"
            >
              SUBMIT PHOTOGRAPHS
            </Link>
          )}
          <Link
            href={contest.pagePath}
            className="inline-flex items-center justify-center border-2 border-brand-900 bg-white px-8 py-4 text-sm font-bold tracking-widest text-brand-900 hover:bg-brand-50"
          >
            BACK TO THE CONTEST
          </Link>
        </div>
      </section>
    </div>
  );
}

export function PhotoContestSuccess({ contest }: { contest: PhotoContest }) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <Content contest={contest} />
    </Suspense>
  );
}
