export const R2_PUBLIC_URL = (
  process.env.NEXT_PUBLIC_R2_URL ||
  "https://pub-2e363c4801984d788277f91abc13b1e1.r2.dev"
).replace(/\/+$/, "");

/**
 * Convertit un chemin média local (/bulletins/..., /images/..., /logos/...)
 * en URL Cloudflare R2 directe pour décharger Vercel et accélérer l'affichage sur mobile.
 */
export function r2MediaUrl(src: string): string {
  if (!src) return src;
  if (/^https?:\/\//i.test(src) || src.startsWith("data:")) return src;
  if (
    src.startsWith("/bulletins/") ||
    src.startsWith("/images/") ||
    src.startsWith("/logos/")
  ) {
    return `${R2_PUBLIC_URL}${src}`;
  }
  return src;
}
