import { NextResponse } from "next/server";

const SENMUTUELLES_ASR_URL = (
  process.env.COUMBA_ASR_URL || "https://senmutuelles.cloud/api/transcribe"
).replace(/\/+$/, "");

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const audio = formData.get("audio");
    const lang = String(formData.get("lang") || "auto");

    if (!audio) {
      return NextResponse.json({ error: "Audio requis" }, { status: 400 });
    }

    const forward = new FormData();
    forward.append("audio", audio);
    forward.append("lang", lang);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 22000);

    try {
      const upstream = await fetch(SENMUTUELLES_ASR_URL, {
        method: "POST",
        body: forward,
        signal: controller.signal,
      });

      if (!upstream.ok) {
        return NextResponse.json({ error: `ASR HTTP ${upstream.status}` }, { status: 502 });
      }

      const data = await upstream.json();
      return NextResponse.json(data, { status: 200 });
    } finally {
      clearTimeout(timer);
    }
  } catch (err) {
    console.error("[api/assistant/asr] error:", err);
    return NextResponse.json({ error: "Transcription vocale indisponible" }, { status: 502 });
  }
}
