"use client";

import { useRef, useState } from "react";

import { PageHero } from "@/components/ui/page-hero";
import { PAYMENT_BASE, type PhotoContest } from "@/content/photo-contest";

import { PhotoContestSponsor } from "./photo-contest-sponsor";

type Photo = { id: number; name: string; size: number };
type Session = { entryNo: string; name: string; max: number; open: boolean; photos: Photo[] };

const MAX_BYTES = 25 * 1024 * 1024;
const ACCEPT = ".jpg,.jpeg,.png,.heic,.heif,.tif,.tiff";

function mb(n: number) {
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}

export function PhotoContestSubmit({ contest }: { contest: PhotoContest }) {
  const [entryNo, setEntryNo] = useState("");
  const [mobile, setMobile] = useState("");
  const [session, setSession] = useState<Session | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  async function call(action: string, extra: Record<string, string | Blob> = {}) {
    const fd = new FormData();
    fd.set("action", action);
    fd.set("entryNo", entryNo);
    fd.set("mobile", mobile);
    for (const [k, v] of Object.entries(extra)) fd.set(k, v);
    const res = await fetch(`${PAYMENT_BASE}/photoContestUpload.php`, { method: "POST", body: fd });
    const data = await res
      .json()
      .catch(() => ({ error: "Unexpected server response. Please try again." }));
    if (!res.ok || data.error) throw new Error(data.error || `Error ${res.status}`);
    return data as Session;
  }

  async function signIn(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      setSession(await call("list"));
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function upload(files: FileList | null) {
    if (!files || !session) return;
    setError("");
    const room = session.max - session.photos.length;
    const list = Array.from(files).slice(0, room);
    if (files.length > room)
      setError(`Only ${room} more photograph${room === 1 ? "" : "s"} can be added.`);
    setBusy(true);
    let current = session;
    for (let i = 0; i < list.length; i++) {
      const f = list[i];
      if (f.size > MAX_BYTES) {
        setError(`${f.name} is ${mb(f.size)}. Files must be under 25 MB.`);
        continue;
      }
      setProgress(`Uploading ${i + 1} of ${list.length}: ${f.name}`);
      try {
        current = await call("upload", { photo: f });
        setSession(current);
      } catch (err) {
        setError(`${f.name}: ${(err as Error).message}`);
      }
    }
    setProgress("");
    setBusy(false);
    if (fileRef.current) fileRef.current.value = "";
  }

  async function remove(id: number) {
    setBusy(true);
    setError("");
    try {
      setSession(await call("delete", { photoId: String(id) }));
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const inputCls =
    "w-full border border-gray-300 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500";

  return (
    <div className="space-y-12 pb-24">
      <div className="container pt-16">
        <PageHero
          eyebrow={`${contest.title} · Submit by ${contest.submitBy}`}
          title="Submit your photographs"
          description={`Upload up to ${contest.maxPhotos} original, full-size photographs taken at HPRC during the contest. JPG, PNG, HEIC or TIFF, up to 25 MB each.`}
          backgroundImage={contest.heroImage}
        />
        <PhotoContestSponsor className="mt-8" />
      </div>

      <section className="container mx-auto max-w-2xl">
        <div className="border border-brand-100 bg-white p-6 shadow-xl md:p-10">
          {!session ? (
            <form onSubmit={signIn} className="space-y-5">
              <h2 className="font-display text-2xl font-bold text-brand-900">Find your entry</h2>
              <p className="text-sm text-gray-600">
                Use the entry number from your confirmation and the mobile number you registered
                with.
              </p>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="entryNo" className="mb-1 block text-sm font-semibold">
                    Entry number
                  </label>
                  <input
                    id="entryNo"
                    value={entryNo}
                    onChange={(e) => setEntryNo(e.target.value)}
                    placeholder="PC-0001"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="mobile" className="mb-1 block text-sm font-semibold">
                    Registered mobile
                  </label>
                  <input
                    id="mobile"
                    type="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    className={inputCls}
                  />
                </div>
              </div>
              {error && <p className="text-sm text-red-600">{error}</p>}
              <button
                type="submit"
                disabled={busy || !entryNo || !mobile}
                className="w-full bg-brand-900 px-8 py-4 text-sm font-bold tracking-widest text-white hover:bg-brand-800 disabled:opacity-60"
              >
                {busy ? "CHECKING…" : "CONTINUE"}
              </button>
            </form>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-600">
                    {session.entryNo}
                  </p>
                  <h2 className="font-display text-2xl font-bold text-brand-900">{session.name}</h2>
                </div>
                <p className="text-sm font-semibold text-gray-700">
                  {session.photos.length} / {session.max} photographs
                </p>
              </div>

              {session.photos.length > 0 && (
                <ul className="divide-y border">
                  {session.photos.map((p, i) => (
                    <li
                      key={p.id}
                      className="flex items-center justify-between gap-3 px-4 py-3 text-sm"
                    >
                      <span className="truncate">
                        <span className="mr-2 font-bold text-brand-600">{i + 1}.</span>
                        {p.name} <span className="text-gray-400">· {mb(p.size)}</span>
                      </span>
                      {session.open && (
                        <button
                          type="button"
                          onClick={() => remove(p.id)}
                          disabled={busy}
                          className="text-xs font-semibold text-red-600 hover:underline disabled:opacity-50"
                        >
                          Remove
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              )}

              {!session.open ? (
                <p className="bg-gray-50 p-4 text-sm text-gray-700">
                  Submissions have closed. Thank you for taking part.
                </p>
              ) : session.photos.length < session.max ? (
                <label className="block cursor-pointer border-2 border-dashed border-brand-200 bg-brand-50/50 p-8 text-center hover:border-brand-500">
                  <input
                    ref={fileRef}
                    type="file"
                    accept={ACCEPT}
                    multiple
                    disabled={busy}
                    onChange={(e) => upload(e.target.files)}
                    className="sr-only"
                  />
                  <span className="block font-semibold text-brand-900">
                    {busy ? progress || "Working…" : "Choose photographs to upload"}
                  </span>
                  <span className="mt-1 block text-xs text-gray-500">
                    {session.max - session.photos.length} remaining · original files, up to 25 MB
                    each
                  </span>
                </label>
              ) : (
                <p className="bg-green-50 p-4 text-sm text-green-900">
                  All {session.max} photographs received. Remove one if you want to replace it.
                </p>
              )}

              {error && <p className="text-sm text-red-600">{error}</p>}
              <p className="text-xs text-gray-500">
                Colour correction and cropping are allowed. Composites, added or removed elements
                and AI-generated images are not. Trouble uploading? Contact {contest.contactName},{" "}
                {contest.contactPhone}.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
