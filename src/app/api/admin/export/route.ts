// Payload-session-guarded CSV export proxy. Verifies the Payload session, forwards the
// filters to PHP export.php with the server token, and streams the CSV back so
// the download stays on the authenticated origin.
import { NextRequest, NextResponse } from "next/server";

import { isCmsAuthenticated } from "@/lib/cms-auth";

export async function GET(req: NextRequest) {
  if (!(await isCmsAuthenticated())) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const sp = req.nextUrl.searchParams;
  const event = sp.get("event");
  const tournament = sp.get("tournament");
  const isClub = event === "club" && !!tournament;
  const contest = sp.get("contest");
  const isPhoto = event === "photo" && !!contest;
  if (!isClub && !isPhoto && event !== "nq" && event !== "ec") {
    return new NextResponse("Bad request", { status: 400 });
  }

  const base = process.env.PAYMENT_API_BASE;
  const apiToken = process.env.ADMIN_API_TOKEN;
  if (!base || !apiToken) {
    return new NextResponse("Server not configured", { status: 500 });
  }

  // Forward the supported filters only.
  const params = new URLSearchParams(
    isClub ? { tournament: tournament! } : isPhoto ? { contest: contest! } : { event: event! },
  );
  for (const key of ["status", "q", "from", "to"]) {
    const v = sp.get(key);
    if (v) params.set(key, v);
  }

  const endpoint = isClub
    ? "tournament_export.php"
    : isPhoto
      ? "photo_contest_export.php"
      : "export.php";
  const url = `${base.replace(/\/$/, "")}/api/admin/${endpoint}?${params.toString()}`;
  const upstream = await fetch(url, {
    headers: { "X-Admin-Token": apiToken },
    cache: "no-store",
  });

  if (!upstream.ok || !upstream.body) {
    return new NextResponse("Export failed", { status: upstream.status || 502 });
  }

  return new NextResponse(upstream.body, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition":
        upstream.headers.get("Content-Disposition") ||
        `attachment; filename="${isClub ? tournament : isPhoto ? contest : event}_registrations.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
