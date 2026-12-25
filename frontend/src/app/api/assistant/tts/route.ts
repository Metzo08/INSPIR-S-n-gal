import { NextResponse } from "next/server";

const SENMUTUELLES_TTS_BASE = (
  process.env.COUMBA_TTS_URL || "https://senmutuelles.cloud/api/tts"
).replace(/\/+$/, "");

function prepareTextForVoice(raw: string, lang: "wo" | "fr"): string {
  let clean = String(raw || "")
    .replace(/INSP!R/gi, "Inspir")
    .replace(/https?:\/\/\S+/gi, "")
    .replace(/[#*_>`•]/g, " ")
    .replace(/\(\+221\)/g, "")
    .replace(/\s+/g, " ")
    .trim();

  // Keep spoken replies crisp & fast on mobile data
  const maxLen = lang === "wo" ? 360 : 650;
  if (clean.length > maxLen) {
    const cut = clean.slice(0, maxLen);
    const lastStop = Math.max(cut.lastIndexOf("."), cut.lastIndexOf("!"), cut.lastIndexOf("?"));
    clean = lastStop > 90 ? cut.slice(0, lastStop + 1) : `${cut}...`;
  }
  return clean;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { text?: string; lang?: string };
    const lang: "wo" | "fr" = body?.lang === "wo" ? "wo" : "fr";
    const text = prepareTextForVoice(body?.text || "", lang);

    if (!text) {
      return NextResponse.json({ error: "Texte requis" }, { status: 400 });
    }

    const url = `${SENMUTUELLES_TTS_BASE}?lang=${lang}&text=${encodeURIComponent(text)}`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), lang === "wo" ? 28000 : 14000);

    try {
      const upstream = await fetch(url, {
        method: "GET",
        signal: controller.signal,
        headers: { Accept: "audio/mpeg, audio/wav, */*" },
      });

      if (!upstream.ok) {
        return NextResponse.json(
          { error: `TTS upstream HTTP ${upstream.status}` },
          { status: 502 }
        );
      }

      const audioBuffer = await upstream.arrayBuffer();
      const contentType = upstream.headers.get("content-type") || "audio/mpeg";
      const cacheHeader = upstream.headers.get("x-tts-cache") || "COUMBA_DAKAR_TTS";

      return new NextResponse(audioBuffer, {
        status: 200,
        headers: {
          "Content-Type": contentType,
          "Cache-Control": "public, max-age=86400",
          "X-Coumba-TTS": cacheHeader,
        },
      });
    } finally {
      clearTimeout(timer);
    }
  } catch (err) {
    console.error("[api/assistant/tts] error:", err);
    return NextResponse.json({ error: "Synthèse vocale momentanément indisponible" }, { status: 502 });
  }
}
