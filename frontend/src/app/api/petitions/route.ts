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
