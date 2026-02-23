import { NextRequest, NextResponse } from "next/server";

const PY_RECO_URL = process.env.PY_RECO_URL || "http://127.0.0.1:8000/recommend";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const pyRes = await fetch(PY_RECO_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      // avoid caching for dynamic recommendations
      cache: "no-store",
    });
    if (!pyRes.ok) {
      const txt = await pyRes.text();
      return NextResponse.json({ error: `Python service error: ${txt}` }, { status: 502 });
    }
    const data = await pyRes.json();
    return NextResponse.json(data, { status: 200 });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "Failed to proxy to Python service" }, { status: 500 });
  }
}
