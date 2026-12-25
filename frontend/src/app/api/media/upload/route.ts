import crypto from "crypto";
import { NextResponse } from "next/server";

const ALLOWED_TYPES: Record<string, { ext: string; magic: (buf: Buffer) => boolean }> = {
  "image/jpeg": {
    ext: "jpg",
    magic: (b) => b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
  },
  "image/png": {
    ext: "png",
    magic: (b) =>
      b.length > 8 &&
      b[0] === 0x89 &&
      b[1] === 0x50 &&
      b[2] === 0x4e &&
      b[3] === 0x47,
  },
  "image/webp": {
    ext: "webp",
    magic: (b) =>
      b.length > 12 &&
      b.subarray(0, 4).toString("ascii") === "RIFF" &&
      b.subarray(8, 12).toString("ascii") === "WEBP",
  },
  "application/pdf": {
    ext: "pdf",
    magic: (b) => b.length > 4 && b.subarray(0, 4).toString("ascii") === "%PDF",
  },
};

function hmacSha256(key: Buffer | string, data: string): Buffer {
  return crypto.createHmac("sha256", key).update(data, "utf8").digest();
}

function sha256Hex(data: Buffer | string): string {
  return crypto.createHash("sha256").update(data).digest("hex");
}

async function putObjectR2(key: string, body: Buffer, contentType: string): Promise<string> {
  const endpoint = (process.env.R2_ENDPOINT || "").replace(/\/+$/, "");
  const bucket = (process.env.R2_BUCKET || "inspir-senegal-media").trim();
  const publicUrl = (
    process.env.R2_PUBLIC_URL ||
    process.env.NEXT_PUBLIC_R2_URL ||
    "https://pub-2e363c4801984d788277f91abc13b1e1.r2.dev"
  ).replace(/\/+$/, "");
  const accessKeyId = (process.env.R2_ACCESS_KEY_ID || "").trim();
  const secretAccessKey = (process.env.R2_SECRET_ACCESS_KEY || "").trim();

  if (!endpoint || !accessKeyId || !secretAccessKey) {
    throw new Error("Configuration Cloudflare R2 manquante sur le serveur.");
  }

  const parsed = new URL(`${endpoint}/${bucket}/${key}`);
  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, "");
  const dateStamp = amzDate.slice(0, 8);
  const region = "auto";
  const service = "s3";
  const payloadHash = sha256Hex(body);

  const canonicalHeaders =
    `content-type:${contentType}\n` +
    `host:${parsed.host}\n` +
    `x-amz-content-sha256:${payloadHash}\n` +
    `x-amz-date:${amzDate}\n`;
  const signedHeaders = "content-type;host;x-amz-content-sha256;x-amz-date";
  const canonicalRequest = [
    "PUT",
    parsed.pathname,
    "",
    canonicalHeaders,
    signedHeaders,
    payloadHash,
  ].join("\n");

  const credentialScope = `${dateStamp}/${region}/${service}/aws4_request`;
  const stringToSign = [
    "AWS4-HMAC-SHA256",
    amzDate,
    credentialScope,
    sha256Hex(canonicalRequest),
  ].join("\n");

  const kDate = hmacSha256(`AWS4${secretAccessKey}`, dateStamp);
  const kRegion = hmacSha256(kDate, region);
  const kService = hmacSha256(kRegion, service);
  const kSigning = hmacSha256(kService, "aws4_request");
  const signature = crypto
    .createHmac("sha256", kSigning)
    .update(stringToSign, "utf8")
    .digest("hex");

  const authorization = `AWS4-HMAC-SHA256 Credential=${accessKeyId}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`;

  const res = await fetch(parsed.toString(), {
    method: "PUT",
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
      "x-amz-content-sha256": payloadHash,
      "x-amz-date": amzDate,
      Authorization: authorization,
    },
    body: new Uint8Array(body),
  });

  if (!res.ok) {
    throw new Error(`R2 upload HTTP ${res.status}`);
  }

  return `${publicUrl}/${key}`;
}

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const folder = String(formData.get("folder") || "uploads")
      .replace(/[^a-z0-9_-]/gi, "")
      .slice(0, 32) || "uploads";

    if (!file || !(file instanceof Blob)) {
      return NextResponse.json({ error: "Fichier requis." }, { status: 400 });
    }

    const maxBytes = 8 * 1024 * 1024; // 8 Mo max
    if (file.size > maxBytes) {
      return NextResponse.json(
        { error: "Fichier trop volumineux (maximum 8 Mo)." },
        { status: 413 }
      );
    }

    const buf = Buffer.from(await file.arrayBuffer());
    const mime = String(file.type || "").toLowerCase();
    const rule = ALLOWED_TYPES[mime];

    if (!rule || !rule.magic(buf)) {
      return NextResponse.json(
        { error: "Format non autorisé ou fichier invalide (JPEG, PNG, WebP ou PDF uniquement)." },
        { status: 400 }
      );
    }

    const uuid = crypto.randomUUID();
    const key = `${folder}/${uuid}.${rule.ext}`;
    const url = await putObjectR2(key, buf, mime);

    return NextResponse.json({ url, key, size: buf.length, contentType: mime }, { status: 201 });
  } catch (err) {
    console.error("[api/media/upload] error:", err);
    return NextResponse.json(
      { error: "Erreur lors de l'envoi vers Cloudflare R2." },
      { status: 500 }
    );
  }
}
