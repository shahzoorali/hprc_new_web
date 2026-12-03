"use client";

import { useState } from "react";

import { PAYMENT_BASE, type PhotoContest } from "@/content/photo-contest";

type Errors = Record<string, string>;

const inputCls = (err?: string) =>
  `w-full border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 ${
    err ? "border-red-400 bg-red-50" : "border-gray-300 bg-white"
  }`;

function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1 block text-sm font-semibold text-gray-900" htmlFor={id}>
        {label} {hint && <span className="font-normal text-gray-500">({hint})</span>}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

export function PhotoContestForm({ contest }: { contest: PhotoContest }) {
  const fee = `₹${contest.fee.toLocaleString("en-IN")}`;
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [isMember, setIsMember] = useState("no");
  const [age, setAge] = useState("");
  const [payMethod, setPayMethod] = useState<"online" | "reception">("online");
  const minor = age !== "" && Number(age) < 18;

  const handleSubmit = (ev: React.FormEvent<HTMLFormElement>) => {
    const fd = new FormData(ev.currentTarget);
    const v = (k: string) => String(fd.get(k) ?? "").trim();
    const e: Errors = {};
    if (!v("name")) e.name = "Full name is required";
    const a = Number(v("age"));
    if (!Number.isInteger(a) || a < 8 || a > 99) e.age = "Enter your age";
    if (!/^(\+?91)?[6-9]\d{9}$/.test(v("mobile").replace(/[\s-]/g, "")))
      e.mobile = "Enter a valid 10-digit mobile number";
    if (!/^\S+@\S+\.\S+$/.test(v("email"))) e.email = "Enter a valid email address";
    if (!v("city")) e.city = "City is required";
    if (!v("occupation")) e.occupation = "Occupation is required";
    if (!v("camera")) e.camera = "Tell us what you will shoot with";
    if (!v("creditName")) e.creditName = "Name for the photo credit is required";
    if (v("isMember") === "yes" && !v("membershipNo"))
      e.membershipNo = "Membership number is required";
    if (a < 18 && !v("guardian")) e.guardian = "Parent or guardian's name and mobile are required";
    if (!fd.get("amateur") || !fd.get("rules") || !fd.get("safety"))
      e.declare = "Please tick all three declarations";
    setErrors(e);
    if (Object.keys(e).length > 0) {
      ev.preventDefault();
      document.getElementById(Object.keys(e)[0])?.focus();
      return;
    }
    setSubmitting(true);
  };

  if (!contest.registrationOpen) {
    return (
      <div className="border border-brand-100 bg-white p-10 text-center shadow-xl">
        <h2 className="font-display text-2xl font-bold text-brand-900">Registrations are closed</h2>
        <p className="mt-2 text-sm text-gray-600">Thank you for your interest in the contest.</p>
      </div>
    );
  }

  return (
    <div className="border border-brand-100 bg-white p-6 shadow-xl md:p-10">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-600">Entry form</p>
      <h2 className="mt-2 font-display text-3xl font-bold text-brand-900">Enter the contest</h2>

      <form
        onSubmit={handleSubmit}
        action={`${PAYMENT_BASE}/photoContestRequestHandler.php`}
        method="POST"
        className="mt-8 space-y-5"
        noValidate
      >
        <input type="hidden" name="contest" value={contest.slug} />

        <Field id="name" label="Full name" error={errors.name}>
          <input id="name" name="name" autoComplete="name" className={inputCls(errors.name)} />
        </Field>

        <div className="grid gap-5 sm:grid-cols-3">
          <Field id="age" label="Age" error={errors.age}>
            <input
              id="age"
              name="age"
              type="number"
              min={8}
              max={99}
              inputMode="numeric"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className={inputCls(errors.age)}
            />
          </Field>
          <div className="sm:col-span-2">
            <Field id="mobile" label="Mobile number" error={errors.mobile}>
              <input
                id="mobile"
                name="mobile"
                type="tel"
                autoComplete="tel"
                className={inputCls(errors.mobile)}
              />
            </Field>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="email" label="E-mail" error={errors.email}>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              className={inputCls(errors.email)}
            />
          </Field>
          <Field id="city" label="City" error={errors.city}>
            <input
              id="city"
              name="city"
              autoComplete="address-level2"
              className={inputCls(errors.city)}
            />
          </Field>
          <Field id="occupation" label="Occupation" error={errors.occupation}>
            <input id="occupation" name="occupation" className={inputCls(errors.occupation)} />
          </Field>
          <Field id="camera" label="Camera or phone you will use" error={errors.camera}>
            <input id="camera" name="camera" className={inputCls(errors.camera)} />
          </Field>
          <Field id="creditName" label="Name for the photo credit" error={errors.creditName}>
            <input id="creditName" name="creditName" className={inputCls(errors.creditName)} />
          </Field>
          <Field id="instagram" label="Instagram handle" hint="optional">
            <input id="instagram" name="instagram" placeholder="@" className={inputCls()} />
          </Field>
          <Field id="isMember" label="Are you an HPRC member?">
            <select
              id="isMember"
              name="isMember"
              value={isMember}
              onChange={(e) => setIsMember(e.target.value)}
              className={inputCls()}
            >
              <option value="no">No</option>
              <option value="yes">Yes</option>
            </select>
          </Field>
          {isMember === "yes" && (
            <Field id="membershipNo" label="Membership number" error={errors.membershipNo}>
              <input
                id="membershipNo"
                name="membershipNo"
                className={inputCls(errors.membershipNo)}
              />
            </Field>
          )}
        </div>

        {minor && (
          <Field
            id="guardian"
            label="Parent or guardian's name and mobile"
            hint="you are under 18"
            error={errors.guardian}
          >
            <input id="guardian" name="guardian" className={inputCls(errors.guardian)} />
          </Field>
        )}

        <fieldset>
          <legend className="mb-2 text-sm font-semibold text-gray-900">
            Days you plan to attend
          </legend>
          <div className="flex flex-wrap gap-2">
            {contest.days.map((d) => (
              <label
                key={d}
                className="flex cursor-pointer items-center gap-2 border border-gray-300 px-3 py-2 text-sm has-[:checked]:border-brand-600 has-[:checked]:bg-brand-50 has-[:checked]:text-brand-900"
              >
                <input type="checkbox" name="days[]" value={d} className="accent-brand-600" />
                {d}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-2 text-sm font-semibold text-gray-900">
            How will you pay the {fee} entry fee?
          </legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {(
              [
                [
                  "online",
                  "Pay online now",
                  "Card, UPI or net banking. Your entry is confirmed at once.",
                ],
                [
                  "reception",
                  "Pay at the club reception",
                  `Your entry is confirmed when the fee is received, by ${contest.registerBy}.`,
                ],
              ] as const
            ).map(([val, t, d]) => (
              <label
                key={val}
                className={`cursor-pointer border p-4 ${payMethod === val ? "border-brand-600 bg-brand-50" : "border-gray-300"}`}
              >
                <span className="flex items-center gap-2 text-sm font-bold text-gray-900">
                  <input
                    type="radio"
                    name="payMethod"
                    value={val}
                    checked={payMethod === val}
                    onChange={() => setPayMethod(val)}
                    className="accent-brand-600"
                  />
                  {t}
                </span>
                <span className="mt-1 block text-xs text-gray-600">{d}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="space-y-3 border-t pt-5">
          {(
            [
              [
                "amateur",
                "I am an amateur photographer and do not earn my living from photography.",
              ],
              [
                "rules",
                "I have read the rules and agree to them, including the use of my photographs by HPRC with credit to me.",
              ],
              ["safety", "I will follow the safety instructions at the club."],
            ] as const
          ).map(([n, t]) => (
            <label key={n} className="flex items-start gap-3 text-sm text-gray-700">
              <input type="checkbox" name={n} value="1" className="mt-1 accent-brand-600" />
              <span>{t}</span>
            </label>
          ))}
          {errors.declare && (
            <p id="declare" tabIndex={-1} className="text-xs text-red-600">
              {errors.declare}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between border border-brand-100 bg-brand-50 px-5 py-4">
          <span className="text-sm font-semibold text-gray-800">Entry fee</span>
          <span className="font-display text-2xl font-bold text-brand-900">{fee}</span>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-brand-900 px-8 py-4 text-sm font-bold tracking-widest text-white transition-colors hover:bg-brand-800 disabled:opacity-60"
        >
          {submitting
            ? payMethod === "online"
              ? "REDIRECTING TO PAYMENT…"
              : "SENDING YOUR ENTRY…"
            : payMethod === "online"
              ? `PAY ${fee} & ENTER`
              : "SEND MY ENTRY"}
        </button>
      </form>
    </div>
  );
}
