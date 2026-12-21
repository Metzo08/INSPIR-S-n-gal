import { NextResponse } from "next/server";
import { getPetitionsStore, serializePetition } from "@/lib/petitionsStore";

export const dynamic = "force-dynamic";

export async function GET() {
  const store = getPetitionsStore();
  return NextResponse.json({
    ok: true,
    petitions: store.map(serializePetition),
  });
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      title?: string;
      summary?: string;
      content?: string;
      goal?: number;
      organization?: string;
      targetInstitution?: string;
    };
    const title = String(body.title || "").trim();
    const content = String(body.content || "").trim();
    if (!title || !content) {
      return NextResponse.json({ error: "Titre et contenu requis." }, { status: 400 });
    }

    const store = getPetitionsStore();
    const slug = title
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
      .slice(0, 70);

    const existing = store.find((p) => p.slug === slug);
    if (existing) {
      return NextResponse.json({ ok: true, petition: serializePetition(existing) });
    }

    const nextId = store.reduce((max, p) => Math.max(max, p.id), 0) + 1;
    const summaryText =
      String(body.summary || "").trim() ||
      content.slice(0, 240);

    const created = {
      id: nextId,
      title,
      slug: slug || `petition-${nextId}`,
      summary: body.organization
        ? `[${body.organization}${body.targetInstitution ? ` • Cible : ${body.targetInstitution}` : ""}] ${summaryText}`
        : summaryText,
      content,
      goal: Math.max(100, Number(body.goal || 2000)),
      status: "PUBLISHED",
      createdAt: new Date().toISOString(),
      signatures: [
        {
          id: Date.now(),
          name: body.organization || "Organisation membre INSP!R Sénégal",
          email: "membre@inspir-senegal.org",
          createdAt: new Date().toISOString(),
        },
      ],
    };

    store.unshift(created);
    return NextResponse.json({ ok: true, petition: serializePetition(created) }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
