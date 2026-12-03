import { revalidatePath } from "next/cache";
import Link from "next/link";
import { notFound } from "next/navigation";

import { photoContest } from "@/content/photo-contest";
import { getPhotoContestEntry, markPhotoContestPaid } from "@/lib/admin-api";
import { isCmsAuthenticated } from "@/lib/cms-auth";

export const dynamic = "force-dynamic";

function str(v: unknown): string {
  return v === null || v === undefined || v === "" ? "—" : String(v);
}

function Field({ label, value }: { label: string; value: unknown }) {
  return (
    <div>
      <dt className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
        {label}
      </dt>
      <dd className="mt-0.5 text-sm text-neutral-800">{str(value)}</dd>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border border-neutral-200 bg-white p-5">
      <h2 className="mb-4 font-display text-base font-bold text-neutral-900">{title}</h2>
      {children}
    </section>
  );
}

async function markPaid(formData: FormData) {
  "use server";
  if (!(await isCmsAuthenticated())) {
    throw new Error("Unauthorized");
  }
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return;
  await markPhotoContestPaid(id, String(formData.get("reference") ?? ""));
  revalidatePath(`/admin/registrations/photo-contest/${id}`);
}

export default async function PhotoContestEntryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const numId = Number(id);
  if (!Number.isInteger(numId) || numId <= 0) notFound();

  let rec;
  try {
    rec = await getPhotoContestEntry(numId);
  } catch {
    notFound();
  }

  const photoUrl = (p: string, download = false) =>
    `/api/admin/document?event=photo&dir=photos&file=${encodeURIComponent(p)}${download ? "&download=1" : ""}`;
  const awaitingReception = !rec.isPaid && rec.payMethod === "reception";

  return (
    <div className="space-y-5">
      <Link
        href="/admin/registrations/photo-contest"
        className="text-sm text-brand-700 hover:text-brand-800"
      >
        ← {photoContest.title}
      </Link>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-sm font-semibold text-brand-700">{rec.entryNo}</p>
          <h1 className="font-display text-2xl font-bold text-neutral-900">{str(rec.name)}</h1>
          <p className="mt-1 text-sm text-neutral-500">Registered {str(rec.created_at)}</p>
        </div>
        <span
          className={`border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${
            rec.isPaid
              ? "border-green-200 bg-green-100 text-green-800"
              : "border-amber-200 bg-amber-100 text-amber-800"
          }`}
        >
          {rec.isPaid
            ? "Confirmed"
            : awaitingReception
              ? "Pay at reception"
              : str(rec.order_status ?? "Not paid")}
        </span>
      </div>

      {!rec.isPaid && (
        <form
          action={markPaid}
          className="flex flex-wrap items-end gap-3 border border-amber-200 bg-amber-50 p-4"
        >
          <input type="hidden" name="id" value={rec.id} />
          <div className="grow">
            <label htmlFor="reference" className="block text-xs font-semibold text-amber-900">
              Received ₹{photoContest.fee.toLocaleString("en-IN")} at reception? Receipt no.
              (optional)
            </label>
            <input
              id="reference"
              name="reference"
              className="mt-1 w-full border border-amber-300 bg-white px-3 py-1.5 text-sm"
            />
          </div>
          <button
            type="submit"
            className="bg-brand-700 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-800"
          >
            Mark as paid &amp; send confirmation
          </button>
        </form>
      )}

      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="Photographer">
          <dl className="grid grid-cols-2 gap-x-4 gap-y-3">
            <Field label="Name" value={rec.name} />
            <Field label="Age" value={rec.age} />
            <Field label="Mobile" value={rec.mobile} />
            <Field label="Email" value={rec.email} />
            <Field label="City" value={rec.city} />
            <Field label="Occupation" value={rec.occupation} />
            <Field label="Camera / phone" value={rec.camera} />
            <Field label="Photo credit" value={rec.creditName} />
            <Field
              label="HPRC member"
              value={rec.isMember ? `Yes (${str(rec.membershipNo)})` : "No"}
            />
            <Field label="Instagram" value={rec.instagram} />
            <Field label="Parent / guardian" value={rec.guardian} />
            <Field label="Days" value={rec.days} />
          </dl>
        </Card>
        <Card title="Payment">
          <dl className="grid grid-cols-2 gap-x-4 gap-y-3">
            <Field
              label="Method chosen"
              value={rec.payMethod === "reception" ? "Reception" : "Online"}
            />
            <Field label="Amount" value={rec.amount ? `₹${rec.amount}` : null} />
            <Field label="Status" value={rec.order_status} />
            <Field label="Payment mode" value={rec.payment_mode} />
            <Field label="Tracking ID" value={rec.tracking_id} />
            <Field label="Bank ref / receipt" value={rec.bank_ref_no} />
            <Field label="Transaction date" value={rec.trans_date} />
            <Field label="Status message" value={rec.status_message} />
          </dl>
        </Card>
      </div>

      <Card title={`Photographs (${rec.photos.length} / ${photoContest.maxPhotos})`}>
        {rec.photos.length === 0 ? (
          <p className="text-sm text-neutral-400">No photographs submitted yet.</p>
        ) : (
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {rec.photos.map((p) => (
              <li key={p.id} className="space-y-1">
                {/\.(jpe?g|png)$/i.test(p.filePath) ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={photoUrl(p.filePath)}
                    alt={p.name ?? ""}
                    loading="lazy"
                    className="aspect-square w-full border object-cover"
                  />
                ) : (
                  <div className="flex aspect-square w-full items-center justify-center border bg-neutral-50 text-xs text-neutral-400">
                    No preview
                  </div>
                )}
                <p className="truncate text-xs text-neutral-600" title={p.name ?? ""}>
                  {p.name} · {(p.size / 1024 / 1024).toFixed(1)} MB
                </p>
                <a
                  href={photoUrl(p.filePath, true)}
                  className="text-xs font-semibold text-brand-700 hover:text-brand-800"
                >
                  Download original
                </a>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
