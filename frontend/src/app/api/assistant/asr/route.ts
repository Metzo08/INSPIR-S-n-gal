import { NextResponse } from "next/server";

const SENMUTUELLES_VOICE_URL = (
  process.env.COUMBA_ASR_URL || "https://senmutuelles.cloud/api/chatbot/voice"
).replace(/\/+$/, "");

async function transcribeWithGemini(
  audioBase64: string,
  mimeType: string,
  lang: string
): Promise<string | null> {
  const apiKey = (process.env.GEMINI_API_KEY || "").trim();
  if (!apiKey) return null;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 14000);
  try {
    const prompt =
      lang === "fr"
        ? "Transcris exactement ce qui est dit dans cet audio en français. Renvoie UNIQUEMENT le texte transcrit, sans commentaire. Si l'audio est vide ou inaudible, renvoie une chaîne vide."
        : "Écoute attentivement cet audio : l'utilisateur parle en wolof de Dakar (ou wolof mélangé avec du français) ou en français. Transcris EXACTEMENT ce qu'il dit en conservant fidèlement les mots wolof (ex. Nanga def, Jërëjëf, Lan mooy, INSP!R Sénégal, protection sociale, CSU, SenMutuelles). Renvoie UNIQUEMENT la transcription brute, sans guillemets ni explication. Si l'audio est vide ou inaudible, renvoie une chaîne vide.";

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
        apiKey
      )}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [
                { text: prompt },
                { inline_data: { mime_type: mimeType, data: audioBase64 } },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.1,
            maxOutputTokens: 250,
            thinkingConfig: { thinkingBudget: 0 },
          },
        }),
      }
    );
    if (!res.ok) return null;
    const data = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const text = (data.candidates?.[0]?.content?.parts || [])
      .map((p) => p.text || "")
      .join(" ")
      .replace(/^["'«\s]+|["'»\s]+$/g, "")
      .trim();
    return text || null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function transcribeWithGroqWhisper(
  audioBlob: Blob,
  filename: string
): Promise<string | null> {
  const apiKey = (process.env.GROQ_API_KEY || "").trim();
  if (!apiKey) return null;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const fd = new FormData();
    fd.append("file", audioBlob, filename);
    fd.append("model", "whisper-large-v3-turbo");
    const res = await fetch("https://api.groq.com/openai/v1/audio/transcriptions", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}` },
      body: fd,
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { text?: string };
    return String(data.text || "").trim() || null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function transcribeWithSenMutuellesBridge(
  audioBase64: string,
  mimeType: string,
  lang: string
): Promise<string | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 18000);
  try {
    const res = await fetch(SENMUTUELLES_VOICE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        audioBase64,
        mimeType,
        lang: lang === "fr" ? "fr" : "wo",
        history: [],
      }),
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { transcript?: string; text?: string };
    return String(data.transcript || data.text || "").trim() || null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const audio = formData.get("audio");
    const lang = String(formData.get("lang") || "auto");

    if (!audio || !(audio instanceof Blob)) {
      return NextResponse.json({ error: "Audio requis" }, { status: 400 });
    }

    const arrayBuffer = await audio.arrayBuffer();
    if (arrayBuffer.byteLength < 600) {
      return NextResponse.json({ text: "", silentRetry: true }, { status: 200 });
    }

    const audioBase64 = Buffer.from(arrayBuffer).toString("base64");
    const safeMime = String(audio.type || "audio/webm").split(";")[0].trim() || "audio/webm";
    const ext = safeMime.includes("mp4") ? "mp4" : safeMime.includes("ogg") ? "ogg" : "webm";

    // 1. Gemini 2.5 Flash audio natif (excellent en Wolof de Dakar & Français)
    let text = await transcribeWithGemini(audioBase64, safeMime, lang);

    // 2. Repli SenMutuelles Voice Bridge (galsenai/whisper-large-v3-wo + Gemini)
    if (!text) {
      text = await transcribeWithSenMutuellesBridge(audioBase64, safeMime, lang);
    }

    // 3. Repli Groq Whisper Large-v3-Turbo
    if (!text) {
      text = await transcribeWithGroqWhisper(audio, `coumba.${ext}`);
    }

    return NextResponse.json({ text: text || "", transcript: text || "" }, { status: 200 });
  } catch (err) {
    console.error("[api/assistant/asr] error:", err);
    return NextResponse.json({ error: "Transcription vocale indisponible" }, { status: 502 });
  }
}
