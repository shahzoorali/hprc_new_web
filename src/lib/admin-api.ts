// Server-only client for the PHP admin JSON API (payment/api/admin/*).
//
// Calls are server-to-server: the Next.js server injects X-Admin-Token so the
// browser never sees the secret and the DB/uploads stay behind PHP. Import this
// only from server components / route handlers — never from a "use client" file.
import "server-only";

export type EventKey = "nq" | "oct_nq" | "ec";

export interface EventEntry {
  id: number;
  event: string;
  horses: string[];
  efi: string[];
}

export interface RegistrationRow {
  id: number;
  name: string | null;
  email: string | null;
  mobile: string | null;
  clubName: string | null;
  amount: string | null;
  order_status: string | null;
  isSuccess: boolean;
  entriesCount: number;
  entries: EventEntry[];
  stablingType: string | null;
  stablingCount: number;
  created_at: string;
  hasDocument: boolean;
}

// Full record: every table column plus derived fields. Columns vary by event
// (NQ adds efiRiderId/isIndian/eventHorseEfi), so index access is permissive.
export interface RegistrationDetail extends Record<string, unknown> {
  id: number;
  isSuccess: boolean;
  entries: EventEntry[];
  entriesCount: number;
  documentPath: string | null;
  documentPath2: string | null;
  headshotPath: string | null;
  horseBreeds: Record<string, string> | null;
}

// Club tournaments (polo etc.): one table for every edition, keyed by slug.
export interface TournamentSummary {
  slug: string;
  name: string;
  label: string;
  sport: string;
  dates: string;
  fee: number;
  pagePath: string;
  total: number;
  success: number;
  failed: number;
  pending: number;
  revenue: number;
}

export interface TournamentEntryRow {
  id: number;
  name: string | null;
  email: string | null;
  mobile: string | null;
  membershipNo: string | null;
  handicap: string | null;
  horses?: string | null;
  amount: string | null;
  order_status: string | null;
  isSuccess: boolean;
  hasPhoto: boolean;
  created_at: string;
}

export interface TournamentEntryDetail extends Record<string, unknown> {
  id: number;
  tournament: string;
  tournamentName: string;
  isSuccess: boolean;
  photoPath: string | null;
}

export interface EventStats {
  total: number;
  success: number;
  failed: number;
  pending: number;
  revenue: number;
  stablesBooked: number;
  entries: number;
}

export interface StatsResponse {
  oct_nq?: EventStats;
  nq?: EventStats;
  ec?: EventStats;
  /** TSEC stables booked against the October camp ledger. */
  tsecCampStables?: number;
}

export interface RegistrationFilters {
  status?: string;
  q?: string;
  from?: string;
  to?: string;
}

function apiBase(): string {
  const base = process.env.PAYMENT_API_BASE;
  if (!base) {
    throw new Error("PAYMENT_API_BASE is not set");
  }
  return base.replace(/\/$/, "");
}

function authHeaders(): HeadersInit {
  const token = process.env.ADMIN_API_TOKEN;
  if (!token) {
    throw new Error("ADMIN_API_TOKEN is not set");
  }
  return { "X-Admin-Token": token };
}

async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(`${apiBase()}/api/admin/${path}`, {
    headers: authHeaders(),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Admin API ${path} failed: ${res.status}`);
  }
  return res.json() as Promise<T>;
}

function filterQuery(filters: RegistrationFilters): string {
  const params = new URLSearchParams();
  if (filters.status) params.set("status", filters.status);
  if (filters.q) params.set("q", filters.q);
  if (filters.from) params.set("from", filters.from);
  if (filters.to) params.set("to", filters.to);
  const s = params.toString();
  return s ? `&${s}` : "";
}

export function getRegistrations(
  event: EventKey,
  filters: RegistrationFilters = {},
): Promise<RegistrationRow[]> {
  return getJson<RegistrationRow[]>(`registrations.php?event=${event}${filterQuery(filters)}`);
}

export function getRegistration(event: EventKey, id: number): Promise<RegistrationDetail> {
  return getJson<RegistrationDetail>(`registration.php?event=${event}&id=${id}`);
}

export function getTournaments(): Promise<TournamentSummary[]> {
  return getJson<TournamentSummary[]>("tournaments.php");
}

export function getTournamentEntries(
  tournament: string,
  filters: RegistrationFilters = {},
): Promise<TournamentEntryRow[]> {
  return getJson<TournamentEntryRow[]>(
    `tournament_entries.php?tournament=${encodeURIComponent(tournament)}${filterQuery(filters)}`,
  );
}

export function getTournamentEntry(id: number): Promise<TournamentEntryDetail> {
  return getJson<TournamentEntryDetail>(`tournament_entry.php?id=${id}`);
}

export function getStats(event: EventKey | "all" = "all"): Promise<StatsResponse> {
  return getJson<StatsResponse>(`stats.php?event=${event}`);
}

export interface StablingSnapshot {
  permanentCapacity: number;
  dailyAvailability: Record<string, number>;
  /** Per-night capacity when it differs from permanentCapacity (October camp). */
  dailyCapacity?: Record<string, number>;
  minAvailable: number;
  lastUpdated: string | null;
  lastRebuiltFromDB: string | null;
  bookingsCount: number;
  totalStablesBooked: number;
}

// Shared August camp stabling availability (NQ + EC). Public PHP endpoint, no
// token; returns daily availability across the camp window. Best-effort — the
// overview tolerates a null result.
export async function getStablingSnapshot(): Promise<StablingSnapshot | null> {
  try {
    const res = await fetch(`${apiBase()}/api/stabling-available-camp.php`, { cache: "no-store" });
    if (!res.ok) return null;
    return (await res.json()) as StablingSnapshot;
  } catch {
    return null;
  }
}

export async function getOctStablingSnapshot(): Promise<StablingSnapshot | null> {
  try {
    const res = await fetch(`${apiBase()}/api/stabling-available-oct-camp.php`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    return (await res.json()) as StablingSnapshot;
  } catch {
    return null;
  }
}

// Photography contest (payment/photo_contest.php). One table for every edition.
export interface PhotoContestEntryRow {
  id: number;
  entryNo: string;
  name: string | null;
  age: number;
  mobile: string | null;
  email: string | null;
  city: string | null;
  isMember: boolean;
  payMethod: "online" | "reception";
  amount: string | null;
  order_status: string | null;
  paymentState: "paid" | "reception" | "unpaid";
  photoCount: number;
  created_at: string;
}

export interface PhotoContestListResponse {
  contest: { slug: string; name: string; dates: string; fee: number; maxPhotos: number };
  stats: {
    total: number;
    paid: number;
    reception: number;
    unpaid: number;
    revenue: number;
    photos: number;
  };
  entries: PhotoContestEntryRow[];
}

export interface PhotoContestPhoto {
  id: number;
  filePath: string;
  name: string | null;
  size: number;
  created_at: string;
}

export interface PhotoContestEntryDetail extends Record<string, unknown> {
  id: number;
  entryNo: string;
  contest: string;
  contestName: string;
  isPaid: boolean;
  isMember: boolean;
  payMethod: string;
  order_status: string | null;
  photos: PhotoContestPhoto[];
}

export function getPhotoContestEntries(
  contest: string,
  filters: { status?: string; q?: string } = {},
): Promise<PhotoContestListResponse> {
  const p = new URLSearchParams({ contest });
  if (filters.status) p.set("status", filters.status);
  if (filters.q) p.set("q", filters.q);
  return getJson<PhotoContestListResponse>(`photo_contest_entries.php?${p.toString()}`);
}

export function getPhotoContestEntry(id: number): Promise<PhotoContestEntryDetail> {
  return getJson<PhotoContestEntryDetail>(`photo_contest_entry.php?id=${id}`);
}

// Records a reception payment; PHP emails the confirmation and syncs the sheet.
export async function markPhotoContestPaid(
  id: number,
  reference: string,
): Promise<PhotoContestEntryDetail> {
  const res = await fetch(`${apiBase()}/api/admin/photo_contest_entry.php`, {
    method: "POST",
    headers: authHeaders(),
    body: new URLSearchParams({ id: String(id), action: "mark_paid", reference }),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Admin API mark_paid failed: ${res.status}`);
  }
  return res.json() as Promise<PhotoContestEntryDetail>;
}
