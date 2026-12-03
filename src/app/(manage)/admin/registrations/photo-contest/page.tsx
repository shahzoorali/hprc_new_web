import Link from "next/link";

import { StatCard } from "@/components/admin/stat-card";
import { photoContest } from "@/content/photo-contest";
import { getPhotoContestEntries } from "@/lib/admin-api";

export const dynamic = "force-dynamic";

const INR = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const STATE: Record<string, [string, string]> = {
  paid: ["Confirmed", "bg-green-100 text-green-800 border-green-200"],
  reception: ["Pay at reception", "bg-amber-100 text-amber-800 border-amber-200"],
  unpaid: ["Not paid", "bg-neutral-100 text-neutral-600 border-neutral-200"],
};

function PaymentStatePill({ state }: { state: string }) {
  const [label, cls] = STATE[state] ?? STATE.unpaid;
  return (
    <span
      className={`inline-block border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${cls}`}
    >
      {label}
    </span>
  );
}

export default async function PhotoContestAdminPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const str = (v: string | string[] | undefined) => (typeof v === "string" ? v : undefined);
  const { contest, stats, entries } = await getPhotoContestEntries(photoContest.slug, {
    status: str(sp.status),
    q: str(sp.q),
  });

  return (
    <div className="space-y-5">
      <Link href="/admin/registrations" className="text-sm text-brand-700 hover:text-brand-800">
        ← Overview
      </Link>
      <div>
        <h1 className="font-display text-2xl font-bold text-neutral-900">{contest.name}</h1>
        <p className="mt-1 text-sm text-neutral-500">
          {contest.dates} · ₹{contest.fee.toLocaleString("en-IN")} per photographer · up to{" "}
          {contest.maxPhotos} photographs each
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <StatCard label="Entries" value={stats.total} />
        <StatCard label="Confirmed" value={stats.paid} accent />
        <StatCard label="Pay at reception" value={stats.reception} />
        <StatCard label="Not paid" value={stats.unpaid} />
        <StatCard label="Revenue" value={INR.format(stats.revenue)} accent />
        <StatCard label="Photos received" value={stats.photos} />
      </div>

      <div className="flex flex-wrap gap-2 text-sm">
        {[
          ["", "All"],
          ["paid", "Confirmed"],
          ["reception", "Pay at reception"],
          ["unpaid", "Not paid"],
        ].map(([v, l]) => (
          <Link
            key={v}
            href={v ? `?status=${v}` : "?"}
            className={`border px-3 py-1 ${(str(sp.status) ?? "") === v ? "border-brand-700 bg-brand-50 text-brand-800" : "border-neutral-200 bg-white text-neutral-600"}`}
          >
            {l}
          </Link>
        ))}
        <a
          href={`/api/admin/export?event=photo&contest=${photoContest.slug}`}
          className="ml-auto bg-brand-600 px-3 py-1 font-semibold text-white hover:bg-brand-700"
        >
          Export CSV
        </a>
      </div>

      <div className="overflow-x-auto border border-neutral-200 bg-white">
        <table className="min-w-full divide-y divide-neutral-100 text-sm">
          <thead className="bg-neutral-50 text-left text-[11px] uppercase tracking-wider text-neutral-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Entry</th>
              <th className="px-4 py-3 font-semibold">Photographer</th>
              <th className="px-4 py-3 font-semibold">City</th>
              <th className="px-4 py-3 font-semibold">Member</th>
              <th className="px-4 py-3 font-semibold">Payment</th>
              <th className="px-4 py-3 font-semibold">Photos</th>
              <th className="px-4 py-3 font-semibold"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {entries.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-neutral-400">
                  No entries match.
                </td>
              </tr>
            ) : (
              entries.map((r) => (
                <tr key={r.id} className="hover:bg-neutral-50">
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-neutral-700">
                    {r.entryNo}
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-medium text-neutral-900">
                      {r.name || "—"} <span className="text-xs text-neutral-400">({r.age})</span>
                    </div>
                    <div className="text-xs text-neutral-500">
                      {[r.mobile, r.email].filter(Boolean).join(" · ")}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-neutral-700">{r.city || "—"}</td>
                  <td className="px-4 py-3 text-neutral-700">{r.isMember ? "Yes" : "No"}</td>
                  <td className="px-4 py-3">
                    <PaymentStatePill state={r.paymentState} />
                  </td>
                  <td className="px-4 py-3 text-neutral-700">
                    {r.photoCount} / {contest.maxPhotos}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/admin/registrations/photo-contest/${r.id}`}
                      className="font-semibold text-brand-700 hover:text-brand-800"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
