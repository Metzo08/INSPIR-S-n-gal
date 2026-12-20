import { NextRequest, NextResponse } from "next/server";
import { getPetitionsStore, serializePetition } from "@/lib/petitionsStore";

export const dynamic = "force-dynamic";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const petitionId = Number(id);
  const store = getPetitionsStore();
  const petition = store.find((p) => p.id === petitionId);

  if (!petition) {
    return NextResponse.json(
      { error: "Pétition introuvable." },
      { status: 404 }
    );
  }

  let body: { name?: string; email?: string } = {};
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Requête JSON invalide." },
      { status: 400 }
    );
  }

  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim().toLowerCase();

  if (!name || !email || !email.includes("@")) {
    return NextResponse.json(
      { error: "Veuillez renseigner votre nom complet et une adresse email valide." },
      { status: 400 }
    );
  }

  const alreadySigned = petition.signatures.some(
    (s) => s.email.toLowerCase() === email
  );
  if (alreadySigned) {
    return NextResponse.json(
      { error: "Cette adresse email a déjà signé cette pétition." },
      { status: 409 }
    );
  }

  const newSig = {
    id: Date.now(),
    name,
    email,
    createdAt: new Date().toISOString(),
  };
  petition.signatures.push(newSig);

  const serialized = serializePetition(petition);
  return NextResponse.json(
    {
      ok: true,
      signatureCount: serialized.signatureCount,
      petition: serialized,
    },
    { status: 201 }
  );
}
