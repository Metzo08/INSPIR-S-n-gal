import { NextResponse } from "next/server";
import { ALL_ORGANIZATIONS, INSPIR_SENEGAL_HUB } from "@/lib/organizations";
import {
  ACTIVITIES_ARTICLES,
  BULLETINS_LIST,
  CVC_REGIONS,
  FOUR_STRATEGIC_MISSIONS,
  PRESIDENT_DATA,
  TEAM_MEMBERS,
  THEMATIC_GROUPS,
} from "@/lib/bulletinsData";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface SourceLink {
  title: string;
  url: string;
  type: "plateforme" | "web";
}

function normalize(str: string): string {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&#0*39;|&#x27;|&apos;/gi, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractKeywords(query: string): string[] {
  const stop = new Set([
    "le", "la", "les", "de", "du", "des", "un", "une", "et", "ou", "en", "au", "aux",
    "pour", "par", "sur", "avec", "sans", "dans", "est", "sont", "qui", "que", "quoi",
    "quel", "quelle", "quels", "quelles", "comment", "pourquoi", "peux", "peut",
    "moi", "nous", "vous", "ils", "elles", "mon", "ma", "mes", "son", "sa", "ses",
    "ce", "cet", "cette", "ces", "tout", "tous", "toute", "toutes", "plus", "tres",
    "faire", "savoir", "bonjour", "salut", "merci", "stp", "svp", "fonctionne",
    "fonctionnement", "senegal", "senegalais", "senegalaise", "inspir", "reseau",
    "plateforme", "protection", "sociale", "social", "organisation", "organisations",
    "droit", "droits", "aide", "aides", "info", "infos", "information", "informations",
  ]);
  return normalize(query)
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !stop.has(w));
}

function searchPlatformContext(query: string) {
  const qNorm = normalize(query);
  const kws = extractKeywords(query);
  const links: SourceLink[] = [];
  const facts: string[] = [];

  const scoreText = (text: string) => {
    const t = normalize(text);
    let score = 0;
    if (qNorm.length >= 4 && t.includes(qNorm)) score += 6;
    for (const k of kws) {
      if (t.includes(k)) score += k.length >= 4 ? 2 : 1;
    }
    return score;
  };

  // 0. Connaissances prioritaires : gouvernance, missions, protection sociale au Sénégal
  if (
    qNorm.includes("coordonnatrice") ||
    qNorm.includes("coordinatrice") ||
    qNorm.includes("anna") ||
    qNorm.includes("president") ||
    qNorm.includes("moustapha") ||
    qNorm.includes("mbengue") ||
    qNorm.includes("equipe")
  ) {
    facts.push(
      `Gouvernance INSP!R Sénégal : Président ${PRESIDENT_DATA.name} (${PRESIDENT_DATA.role}). Coordonnatrice nationale : Anna Gueye, téléphone : (+221) 77 554 56 80.`
    );
    links.push({ title: "Mot du président et équipe", url: "/mot-du-president", type: "plateforme" });
  }

  if (qNorm.includes("mission") || qNorm.includes("objectif") || qNorm.includes("axe")) {
    for (const m of FOUR_STRATEGIC_MISSIONS) {
      facts.push(`Mission ${m.number} (${m.title}) : ${m.mission} Objectifs : ${m.objectives.join(" ; ")}.`);
    }
    links.push({ title: "Plaidoyer, missions et objectifs", url: "/plaidoyers", type: "plateforme" });
  }

  if (qNorm.includes("plaidoyer") || qNorm.includes("groupe")) {
    for (const g of THEMATIC_GROUPS.slice(0, 5)) {
      facts.push(`Groupe de plaidoyer n°${g.number} (${g.title}) : ${g.description} Pilotes : ${g.leadOrgs.join(", ")}.`);
    }
    links.push({ title: "Les 5 groupes de plaidoyer", url: "/plaidoyers", type: "plateforme" });
  }

  if (qNorm.includes("membre") || qNorm.includes("allie") || qNorm.includes("combien")) {
    facts.push(
      `Effectif officiel INSP!R Sénégal : 25 membres au total (13 membres actifs et 12 alliés), interagissant avec l'ensemble des acteurs concernés (institutions publiques, collectivités, partenaires techniques et réseaux internationaux).`
    );
    links.push({ title: "Membres, alliés et partenaires", url: "/partenaires", type: "plateforme" });
  }

  if (qNorm.includes("bourse") || qNorm.includes("bsf") || qNorm.includes("rnu") || qNorm.includes("familiale")) {
    facts.push(
      `Bourse de sécurité familiale (BSF) et Registre national unique (RNU) : programme national piloté par la DGPSN offrant une allocation financière trimestrielle aux ménages vulnérables inscrits au RNU, assortie d'un accompagnement social (scolarisation, vaccination, état civil) et de l'enrôlement à la CSU.`
    );
    links.push({ title: "Fiche DGPSN", url: "/partenaires/dgpsn", type: "plateforme" });
  }

  if (qNorm.includes("csu") || qNorm.includes("cmu") || qNorm.includes("mutuelle") || qNorm.includes("sen-csu") || qNorm.includes("senmutuelle") || qNorm.includes("sante")) {
    facts.push(
      `SEN-CSU (Couverture sanitaire universelle) : agence nationale chargée de l'extension de la protection sociale en santé au Sénégal via les mutuelles de santé communautaires (prise en charge jusqu'à 80 % des soins et médicaments essentiels) et les initiatives de gratuité (enfants de 0 à 5 ans, Plan Sésame +60 ans, césarienne, dialyse).`
    );
    facts.push(
      `SenMutuelles (https://senmutuelles.cloud) : plateforme numérique sénégalaise dédiée aux mutuelles de santé et à la CSU, offrant la carte de santé numérique QR/NFC vérifiable en un scan, l'adhésion et le paiement des cotisations par Wave et Orange Money avec reçu instantané, la télémédecine, les bons de pharmacie, l'assistante vocale IA Zahara en français et en wolof, ainsi qu'un espace de gestion transparent pour les mutuelles communautaires.`
    );
    links.push({ title: "Fiche SEN-CSU", url: "/partenaires/sen-csu", type: "plateforme" });
    links.push({ title: "SenMutuelles • CSU numérique", url: "https://senmutuelles.cloud", type: "web" });
  }

  if (qNorm.includes("handicap") || qNorm.includes("egalite des chances") || qNorm.includes("cec")) {
    facts.push(
      `Carte d'égalité des chances (CEC) : dispositif du Ministère de la Famille, de l'Action sociale et des Solidarités facilitant l'accès des personnes en situation de handicap aux soins, à l'éducation, aux transports et aux aides sociales. INSP!R Sénégal agit avec l'ANHMS et la FNPVH pour son effectivité.`
    );
    links.push({ title: "Fiche Ministère de la Famille (MFS)", url: "/partenaires/mfs", type: "plateforme" });
  }

  if (qNorm.includes("ipres") || qNorm.includes("retraite") || qNorm.includes("css") || qNorm.includes("ipm") || qNorm.includes("informel")) {
    facts.push(
      `Protection sociale des travailleurs au Sénégal : les salariés du secteur formel relèvent de l'IPRES (retraite), de la CSS (prestations familiales et accidents du travail) et des IPM (assurance maladie). INSP!R Sénégal et ses alliés syndicaux (CNTS, UDTS) plaident pour l'extension de la protection sociale aux travailleurs de l'économie informelle.`
    );
    links.push({ title: "Plaidoyer et travail décent", url: "/plaidoyers", type: "plateforme" });
  }

  // 1. Organisations (seuil strict pour éviter les faux positifs)
  const matchedOrgs = ALL_ORGANIZATIONS.map((o) => {
    const exactId =
      (o.shortName && qNorm.includes(normalize(o.shortName))) ||
      qNorm.includes(normalize(o.slug)) ||
      qNorm.includes(normalize(o.displayName));
    const baseScore = scoreText(
      `${o.name} ${o.shortName || ""} ${o.thematic} ${o.description} ${o.mission} ${o.region} ${o.president?.name || ""} ${o.focalPoint?.name || ""}`
    );
    return { org: o, score: exactId ? baseScore + 10 : baseScore };
  })
    .filter((x) => x.score >= 4)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  for (const { org } of matchedOrgs) {
    facts.push(
      `Organisation ${org.displayName} (${org.category}, ${org.region}) : ${org.description}` +
        (org.president ? ` Direction : ${org.president.name} (${org.president.role}).` : "") +
        (org.focalPoint ? ` Point focal : ${org.focalPoint.name} (${org.focalPoint.role}).` : "") +
        (org.phone ? ` Tél. : ${org.phone}.` : "") +
        (org.email ? ` Email : ${org.email}.` : "")
    );
    links.push({
      title: `Fiche ${org.shortName || org.displayName}`,
      url: `/partenaires/${org.slug}`,
      type: "plateforme",
    });
  }

  // 2. CVC (seuil strict)
  const matchedCvcs = CVC_REGIONS.map((c) => {
    const exactRegion = qNorm.includes(normalize(c.region));
    const baseScore = scoreText(`${c.name} ${c.region} ${c.summary} ${c.radioPartner || ""} ${c.highlights.join(" ")}`);
    return { cvc: c, score: exactRegion ? baseScore + 8 : baseScore };
  })
    .filter((x) => x.score >= 4)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2);

  for (const { cvc } of matchedCvcs) {
    facts.push(
      `${cvc.name} (${cvc.region}, statut : ${cvc.status}${cvc.radioPartner ? `, radio : ${cvc.radioPartner}` : ""}) : ${cvc.summary}`
    );
    links.push({
      title: `Page dédiée ${cvc.name}`,
      url: `/carte/cvc/${cvc.id}`,
      type: "plateforme",
    });
  }

  // 3. Missions & Groupes de plaidoyer
  const matchedMissions = FOUR_STRATEGIC_MISSIONS.filter(
    (m) => scoreText(`${m.title} ${m.mission} ${m.objectives.join(" ")}`) > 0
  );
  const matchedGroups = THEMATIC_GROUPS.filter(
    (g) => scoreText(`${g.title} ${g.description} ${g.priorities.join(" ")} ${g.leadOrgs.join(" ")}`) > 0
  );

  if (matchedMissions.length > 0 || qNorm.includes("mission") || qNorm.includes("objectif")) {
    const list = matchedMissions.length > 0 ? matchedMissions : FOUR_STRATEGIC_MISSIONS;
    for (const m of list.slice(0, 4)) {
      facts.push(`Mission ${m.number} (${m.title}) : ${m.mission} Objectifs : ${m.objectives.join(" ; ")}.`);
    }
    links.push({ title: "Plaidoyer, missions et objectifs", url: "/plaidoyers", type: "plateforme" });
  }

  if (matchedGroups.length > 0 || qNorm.includes("plaidoyer") || qNorm.includes("groupe")) {
    const list = matchedGroups.length > 0 ? matchedGroups : THEMATIC_GROUPS;
    for (const g of list.slice(0, 3)) {
      facts.push(`Groupe de plaidoyer n°${g.number} (${g.title}) : ${g.description} Pilotes : ${g.leadOrgs.join(", ")}.`);
    }
    if (!links.some((l) => l.url === "/plaidoyers")) {
      links.push({ title: "Les 5 groupes de plaidoyer", url: "/plaidoyers", type: "plateforme" });
    }
  }

  // 4. Actualités & Bulletins (seuil strict)
  const matchedArticles = ACTIVITIES_ARTICLES.map((a) => ({
    art: a,
    score: scoreText(`${a.title} ${a.excerpt} ${a.location} ${a.category}`),
  }))
    .filter((x) => x.score >= 4)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2);

  for (const { art } of matchedArticles) {
    facts.push(`Actualité (${art.dateLabel}, ${art.location}, ${art.bulletinSource}) : ${art.title}. ${art.excerpt}`);
    links.push({
      title: art.title.slice(0, 65),
      url: `/actualites?article=${art.slug}`,
      type: "plateforme",
    });
  }

  if (qNorm.includes("bulletin") || qNorm.includes("archive") || qNorm.includes("pdf") || qNorm.includes("publication")) {
    for (const b of BULLETINS_LIST) {
      facts.push(`${b.title} (${b.period}, ${b.pages} pages) : ${b.description}`);
    }
    links.push({ title: "Publications et archives des bulletins", url: "/publications", type: "plateforme" });
  }

  if (qNorm.includes("president") || qNorm.includes("moustapha") || qNorm.includes("mbengue") || qNorm.includes("equipe") || qNorm.includes("anna")) {
    facts.push(
      `Présidence : ${PRESIDENT_DATA.name} (${PRESIDENT_DATA.role}). Slogan : « ${PRESIDENT_DATA.slogan} ». Coordonnatrice nationale : Anna Gueye, téléphone : (+221) 77 554 56 80.`
    );
    links.push({ title: "Mot du président et équipe", url: "/mot-du-president", type: "plateforme" });
  }

  if (qNorm.includes("contact") || qNorm.includes("telephone") || qNorm.includes("numero") || qNorm.includes("adresse") || qNorm.includes("siege") || qNorm.includes("rejoindre") || qNorm.includes("adherer")) {
    facts.push(
      `Coordination nationale INSP!R Sénégal : ${INSPIR_SENEGAL_HUB.address}. Téléphone (Anna Gueye) : (+221) 77 554 56 80. Courriel : ${INSPIR_SENEGAL_HUB.email}. Formulaire de collecte pour les organisations : https://inspir-senegal-collecte.vercel.app.`
    );
    links.push({ title: "Nous contacter", url: "/contact", type: "plateforme" });
  }

  if (qNorm.includes("petition") || qNorm.includes("signer") || qNorm.includes("mobilisation")) {
    links.push({ title: "Mobilisation et pétitions citoyennes", url: "/mobilisation", type: "plateforme" });
  }

  if (qNorm.includes("photo") || qNorm.includes("video") || qNorm.includes("mediatheque")) {
    links.push({ title: "Médiathèque photos et vidéos", url: "/mediatheque", type: "plateforme" });
  }

  if (qNorm.includes("cvc") || qNorm.includes("carte") || qNorm.includes("kedougou")) {
    if (qNorm.includes("kedougou")) {
      facts.push("Précision officielle : dans la configuration actuelle d'INSP!R Sénégal, il n'y a pas de CVC Kédougou active à présenter.");
    }
    if (!links.some((l) => l.url.startsWith("/carte"))) {
      links.push({ title: "Carte interactive et CVC", url: "/carte", type: "plateforme" });
    }
  }

  // Deduplicate links
  const uniqueLinks: SourceLink[] = [];
  const seenUrls = new Set<string>();
  for (const l of links) {
    if (!seenUrls.has(l.url)) {
      seenUrls.add(l.url);
      uniqueLinks.push(l);
    }
  }

  return { facts: Array.from(new Set(facts)), links: uniqueLinks.slice(0, 5) };
}

async function searchWebLive(query: string): Promise<{ snippets: string[]; sources: SourceLink[] }> {
  const snippets: string[] = [];
  const sources: SourceLink[] = [];

  const enrichedQuery =
    normalize(query).includes("senegal") || normalize(query).includes("inspir")
      ? query
      : `${query} protection sociale Sénégal`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4500);

  try {
    const braveKey = process.env.BRAVE_SEARCH_API_KEY;
    if (braveKey) {
      try {
        const compactKws = extractKeywords(query).slice(0, 6).join(" ");
        const braveQuery = compactKws
          ? `${compactKws} Sénégal protection sociale`
          : enrichedQuery.slice(0, 120);
        const braveRes = await fetch(
          `https://api.search.brave.com/res/v1/web/search?q=${encodeURIComponent(
            braveQuery
          )}&count=4&search_lang=fr`,
          {
            signal: controller.signal,
            headers: {
              Accept: "application/json",
              "X-Subscription-Token": braveKey,
            },
          }
        );
        if (braveRes.ok) {
          const bData = (await braveRes.json()) as {
            web?: { results?: Array<{ title?: string; url?: string; description?: string }> };
          };
          for (const r of (bData.web?.results || []).slice(0, 4)) {
            const title = decodeHtmlEntities(r.title || "");
            const desc = decodeHtmlEntities((r.description || "").replace(/<[^>]+>/g, ""));
            if (r.url && title && desc) {
              snippets.push(`[Web] ${title} : ${desc}`);
              sources.push({ title: title.slice(0, 70), url: r.url, type: "web" });
            }
          }
          if (snippets.length > 0) {
            return { snippets, sources };
          }
        }
      } catch {
        // Fallback DuckDuckGo / Wikipedia si Brave indisponible
      }
    }

    const [wikiRes, ddgRes] = await Promise.allSettled([
      fetch(
        `https://fr.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(
          enrichedQuery
        )}&utf8=&format=json&srlimit=3`,
        { signal: controller.signal, headers: { "User-Agent": "INSPIR-Senegal-Assistant/1.0" } }
      ),
      fetch(
        `https://html.duckduckgo.com/html/?q=${encodeURIComponent(enrichedQuery)}`,
        {
          signal: controller.signal,
          headers: {
            "User-Agent": "Mozilla/5.0 (compatible; INSPIRSenegalBot/1.0; +https://inspir-senegal.vercel.app)",
            "Accept-Language": "fr-SN,fr;q=0.9",
          },
        }
      ),
    ]);

    if (ddgRes.status === "fulfilled" && ddgRes.value.ok) {
      const html = await ddgRes.value.text();
      const resultRegex =
        /<a[^>]+class="result__a"[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>[\s\S]*?<a[^>]+class="result__snippet"[^>]*>([\s\S]*?)<\/a>/gi;
      let match: RegExpExecArray | null;
      let count = 0;
      while ((match = resultRegex.exec(html)) !== null && count < 4) {
        let rawUrl = match[1];
        const uddg = rawUrl.match(/uddg=([^&]+)/);
        if (uddg) rawUrl = decodeURIComponent(uddg[1]);
        const title = decodeHtmlEntities(match[2].replace(/<[^>]+>/g, ""));
        const snippet = decodeHtmlEntities(match[3].replace(/<[^>]+>/g, ""));
        if (rawUrl.startsWith("http") && title && snippet) {
          snippets.push(`[Web] ${title} : ${snippet}`);
          sources.push({ title: title.slice(0, 70), url: rawUrl, type: "web" });
          count++;
        }
      }
    }

    if (wikiRes.status === "fulfilled" && wikiRes.value.ok && snippets.length < 3) {
      const data = (await wikiRes.value.json()) as {
        query?: { search?: { title: string; snippet: string; pageid: number }[] };
      };
      const kws = extractKeywords(query);
      for (const item of (data.query?.search || []).slice(0, 3)) {
        const cleanTitle = decodeHtmlEntities(item.title);
        const cleanSnippet = decodeHtmlEntities(item.snippet.replace(/<[^>]+>/g, ""));
        const combinedNorm = normalize(`${cleanTitle} ${cleanSnippet}`);
        const isRelevant =
          kws.length === 0 || kws.some((k) => k.length >= 3 && combinedNorm.includes(k));
        if (cleanSnippet && isRelevant) {
          snippets.push(`[Encyclopédie] ${cleanTitle} : ${cleanSnippet}`);
          sources.push({
            title: `${cleanTitle} (Wikipédia)`,
            url: `https://fr.wikipedia.org/?curid=${item.pageid}`,
            type: "web",
          });
          if (snippets.length >= 3) break;
        }
      }
    }
  } catch {
    // Non-bloquant : la base INSP!R locale reste toujours disponible
  } finally {
    clearTimeout(timeout);
  }

  return { snippets, sources };
}

function detectAssistantLanguage(
  message: string,
  requestedLang?: string,
  history: ChatMessage[] = []
): "wo" | "fr" {
  if (requestedLang === "wo") return "wo";
  if (requestedLang === "fr") return "fr";

  const low = normalize(message);
  if (/(en wolof|ci wolof|waxal wolof|parle wolof|degg nga wolof|wolof)/.test(low)) {
    return "wo";
  }
  if (/(en francais|parle francais|reponds en francais)/.test(low)) {
    return "fr";
  }

  const wolofRegex =
    /\b(nanga|na nga|nangadef|naka\s+(nga|la|laay|lanuy|lagnouy)|lan\s+(la|moy|mooy)|naata|niata|gnata|dama|danga|dafa|danu|dagnou|danuy|mangi|yangi|mungi|men|meun|begg|beug|xam|kham|faju|fajukaay|opitaal|garab|jigeen|eumb|wesin|bokk|bindu|jerejef|diereudieuf|wallu|ndax|ndakh|mooy|fay|rekk|rek|leegi|mbokk|soxla|dimbali|xaalis|feebar|wergu|yaram|salamaalekum|salamalekoum|asalaam|waaw|deedet|amul|bax na|fan la|sama|ci\s+(senegal|dakar|ndakaaru|csu|cmu|inspir|mutuelle))\b/i;

  if (wolofRegex.test(low)) return "wo";

  const lastUser = history.filter((h) => h.role === "user").slice(-1)[0];
  if (lastUser && wolofRegex.test(normalize(lastUser.content)) && message.length < 30) {
    return "wo";
  }

  return "fr";
}

function buildSystemContext(
  platformFacts: string[],
  webSnippets: string[],
  targetLang: "wo" | "fr" = "fr"
): string {
  const today = new Date().toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Africa/Dakar",
  });

  const langRule =
    targetLang === "wo"
      ? `- LANGUE OBLIGATOIRE : Réponds UNIQUEMENT en vrai wolof parlé de Dakar (wolof urbain naturel, chaleureux et respectueux comme à Dakar, en gardant les sigles officiels comme CSU, SEN-CSU, SenMutuelles, INSPIR Sénégal, RNU). Fais des phrases courtes et claires (3 à 5 phrases maximum) faciles à écouter à voix haute. N'invente jamais de faux mots wolof.`
      : `- Réponds avec bienveillance, clarté et précision en français (tu parles aussi couramment le wolof de Dakar dès qu'on t'écrit ou te parle en wolof).`;

  return [
    `Tu t'appelles Coumba, tu es l'Assistante sociale virtuelle officielle d'INSP!R Sénégal (Réseau national multi-acteurs pour le droit à la protection sociale au Sénégal).`,
    `Date actuelle à Dakar : ${today}.`,
    `Règles strictes :`,
    langRule,
    `- N'utilise jamais de tiret long (—) ni d'étoiles décoratives.`,
    `- Utilise en priorité les données officielles d'INSP!R Sénégal ci-dessous et complète avec les résultats de recherche web vérifiés.`,
    `- Ne donne jamais de faux numéro ou de fausse information. En cas d'accompagnement humain ou de demande officielle, oriente vers la Coordination nationale (Anna Gueye, tél. : (+221) 77 554 56 80, siège au GRAIM à Thiès).`,
    `- Dès qu'une question porte sur la CSU, la SEN-CSU, les mutuelles de santé ou l'assurance maladie au Sénégal, mets aussi en valeur la plateforme numérique SenMutuelles (https://senmutuelles.cloud) et ses fonctionnalités clés : carte de santé numérique QR/NFC, adhésion et cotisations par Wave et Orange Money, télémédecine, bons de pharmacie, assistante vocale IA Zahara (français et wolof) et gestion digitale des mutuelles communautaires.`,
    ``,
    `FAITS OFFICIELS INSP!R SÉNÉGAL :`,
    `- Effectif : 25 membres au total (13 membres actifs et 12 alliés). INSP!R Sénégal interagit avec l'ensemble des acteurs concernés (institutions publiques, collectivités, syndicats, mutuelles, société civile, partenaires techniques et réseaux internationaux).`,
    `- Présidence : ${PRESIDENT_DATA.name} (${PRESIDENT_DATA.role}). Coordonnatrice nationale : Anna Gueye ((+221) 77 554 56 80).`,
    `- CNTS : Secrétaire général Mody Guiro ; représentante et point focal CNTS : Seynabou Gueye.`,
    `- AJE : Action Jeunesse et Environnement.`,
    `- Partenaires et institutions clés : Union européenne, WSM (We Social Movements), Mutualité Chrétienne de Belgique, DGD, SEN-CSU, DGPSN, Ministère de la Famille, de l'Action sociale et des Solidarités, Réseau des Parlementaires pour la Protection Sociale (RPPS), INSP!R International.`,
    `- 4 missions stratégiques : 1) Plaidoyer législatif et budgétaire (Loi d'orientation sur la protection sociale) ; 2) Extension de la CSU et consolidation des mutuelles (avec la SEN-CSU) ; 3) Travail décent, économie informelle, jeunes, femmes et transition juste ; 4) Veille citoyenne territoriale (CVC) et synergies multi-acteurs.`,
    `- 5 groupes de plaidoyer : 1) Assurance santé et protection sociale ; 2) Économie informelle, apprentissage et insertion professionnelle ; 3) Formalisation et syndicalisation ; 4) Action politique et cadre légal ; 5) Genre, inclusion sociale et environnement (transition juste).`,
    `- Rubriques de la plateforme : Accueil (/), Présidence (/mot-du-president), Actualités (/actualites), Publications et archives (/publications), Médiathèque (/mediatheque), Plaidoyer (/plaidoyers), Carte et pages dédiées des CVC (/carte), Mobilisation et pétitions (/mobilisation), Membres et partenaires (/partenaires), Recherche (/recherche), Contact (/contact).`,
    `- Équipe et points focaux : ${TEAM_MEMBERS.map((t) => `${t.name} (${t.role}, ${t.organization})`).join(" ; ")}.`,
    ``,
    platformFacts.length > 0 ? `EXTRAITS PERTINENTS DE LA PLATEFORME :\n${platformFacts.join("\n")}` : "",
    webSnippets.length > 0 ? `RÉSULTATS DE RECHERCHE INTERNET EN DIRECT :\n${webSnippets.join("\n")}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

async function askOpenAICompatibleLLM(
  systemPrompt: string,
  history: ChatMessage[],
  message: string
): Promise<{ reply: string; model: string } | null> {
  const apiKey = process.env.LLM_API_KEY || process.env.GROQ_API_KEY || process.env.OPENAI_API_KEY;
  if (!apiKey) return null;

  const baseUrl = (
    process.env.LLM_BASE_URL ||
    (process.env.GROQ_API_KEY ? "https://api.groq.com/openai/v1" : "https://api.openai.com/v1")
  ).replace(/\/+$/, "");

  const model =
    process.env.LLM_MODEL ||
    (baseUrl.includes("groq.com") ? "llama-3.3-70b-versatile" : "gpt-4o-mini");

  const messages = [
    { role: "system", content: systemPrompt },
    ...history.slice(-6).map((m) => ({
      role: m.role === "assistant" ? "assistant" : "user",
      content: m.content,
    })),
    { role: "user", content: message },
  ];

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 16000);
  try {
    const res = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      signal: controller.signal,
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.3,
        max_tokens: 750,
      }),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const reply = (data.choices?.[0]?.message?.content || "")
      .replace(/—/g, ",")
      .replace(/[★☆✨⭐]/g, "")
      .trim();
    if (!reply) return null;
    return { reply, model };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function askGeminiWithGrounding(
  systemPrompt: string,
  history: ChatMessage[],
  message: string
): Promise<{ reply: string; webSources: SourceLink[] } | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const contents = [
    ...history.slice(-6).map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    })),
    { role: "user", parts: [{ text: message }] },
  ];

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 14000);
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
        apiKey
      )}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents,
          generationConfig: {
            temperature: 0.35,
            maxOutputTokens: 1000,
            thinkingConfig: { thinkingBudget: 0 },
          },
        }),
      }
    );
    if (!res.ok) return null;
    const data = (await res.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
        groundingMetadata?: {
          groundingChunks?: Array<{ web?: { uri?: string; title?: string } }>;
        };
      }>;
    };
    const cand = data.candidates?.[0];
    const reply = (cand?.content?.parts || [])
      .map((p) => p.text || "")
      .join("")
      .replace(/—/g, ",")
      .trim();
    if (!reply) return null;

    const webSources: SourceLink[] = [];
    for (const chunk of cand?.groundingMetadata?.groundingChunks || []) {
      if (chunk.web?.uri && chunk.web?.title) {
        webSources.push({ title: chunk.web.title, url: chunk.web.uri, type: "web" });
      }
    }
    return { reply, webSources: webSources.slice(0, 4) };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function buildSmartFallbackReply(
  message: string,
  platformFacts: string[],
  webSnippets: string[],
  targetLang: "wo" | "fr" = "fr"
): string {
  const q = normalize(message);

  if (targetLang === "wo") {
    if (/^(bonjour|bonsoir|salut|hello|salam|salaam|nanga def|naka nga def|as salam)/.test(q) && q.length < 45) {
      return (
        "Salamaalekum ! Màngi fi rekk alxandulillaah. Man la Coumba, sa assistante sociale ci INSP!R Sénégal. " +
        "Mën naa la dimbali ci wallu protection sociale ci Sénégal : CSU ak SenMutuelles, bourse de sécurité familiale, carte d'égalité des chances ak liggéeyu INSP!R Sénégal. Lan nga bëgg xam tey ?"
      );
    }
    if (q.includes("merci") || q.includes("jerejef") || q.includes("diereudieuf")) {
      return "Jërëjëf sa mbokk ! Saa soo soxlaa ndimbal ci wallu protection sociale ci Sénégal, dellusil ci man rekk. Mën nga itam jokkoo ak Anna Gueye ci 77 554 56 80.";
    }
    if (q.includes("csu") || q.includes("cmu") || q.includes("mutuelle") || q.includes("sante") || q.includes("faju") || q.includes("opitaal")) {
      return (
        "Ci wallu wér-gi-yaram, SEN-CSU ak mutuelles de santé yi dañuy dimbali waa Sénégal ba ñu am prise en charge 80 % ci opitaal yi ak 50 % ci garab yi. " +
        "Ak plateforme SenMutuelles (https://senmutuelles.cloud), mën nga am sa kàrtu santé numérique ak QR code, fay ci Wave walla Orange Money te waxtaan ak doktoor ci vidéo."
      );
    }
    if (q.includes("bourse") || q.includes("bsf") || q.includes("rnu")) {
      return (
        "Bourse de sécurité familiale bi program bu DGPSN la ngir dimbali njaboot yu néew doole yi nekk ci Registre national unique (RNU), te mu ànd ak kàrtu CSU ngir wér-gi-yaram. " +
        "Soo soxlaa ndimbal, jokkool ak coordination INSP!R Sénégal (Anna Gueye) ci 77 554 56 80."
      );
    }
    if (q.includes("handicap") || q.includes("egalite") || q.includes("cec")) {
      return (
        "Carte d'égalité des chances bi dafay dimbali nit ñi am handicap ngir ñu mën a faju, jàng te jot ci ndimbalu sociale ci Sénégal. " +
        "INSP!R Sénégal dafay liggéey ak ANHMS ak FNPVH ngir aar seen droits. Jokkool ak Anna Gueye ci 77 554 56 80."
      );
    }
    return (
      "Man la Coumba ci INSP!R Sénégal, réseau bi am 25 membres (13 membres actifs ak 12 alliés) ngir aar droit ci protection sociale ci Sénégal. " +
      "Mën nga ma laaj ci CSU ak SenMutuelles, bourse de sécurité familiale, carte d'égalité des chances, CVC yi walla groupes de plaidoyer yi. " +
      "Ngir jokkoo ak coordination bi, woowal Anna Gueye ci 77 554 56 80."
    );
  }

  // Salutations FR / Wolof
  if (/^(bonjour|bonsoir|salut|hello|salam|salaam|nanga def|naka nga def|as salam)/.test(q) && q.length < 40) {
    return (
      "Bonjour et bienvenue sur la plateforme officielle d'INSP!R Sénégal ! " +
      "Je suis Coumba, votre Assistante sociale virtuelle. Je connais l'ensemble de la plateforme (nos 25 membres : 13 membres actifs et 12 alliés, nos 4 missions, nos 5 groupes de plaidoyer, les Cellules de veille citoyenne, les bulletins n°3 et n°4) et je peux également effectuer des recherches en ligne sur la protection sociale au Sénégal (CSU / SEN-CSU, DGPSN, RNU, mutuelles de santé, IPM, retraites, droits sociaux).\n\n" +
      "Comment puis-je vous aider aujourd'hui ?"
    );
  }

  if (q.includes("merci") || q.includes("jerejef") || q.includes("diereudieuf")) {
    return (
      "Avec plaisir ! N'hésitez pas si vous avez d'autres questions sur INSP!R Sénégal ou sur vos droits à la protection sociale. " +
      "Pour un échange direct avec la coordination nationale, vous pouvez joindre Anna Gueye au (+221) 77 554 56 80."
    );
  }

  const parts: string[] = [];

  if (platformFacts.length > 0) {
    parts.push("Voici les informations officielles issues de la plateforme INSP!R Sénégal :");
    for (const f of platformFacts.slice(0, 6)) {
      parts.push(`• ${f}`);
    }
  } else if (
    q.includes("inspir") ||
    q.includes("reseau") ||
    q.includes("plateforme") ||
    q.includes("membre")
  ) {
    parts.push(
      "INSP!R Sénégal est le réseau national multi-acteurs pour le droit à la protection sociale au Sénégal. " +
        "Il regroupe 25 membres (13 membres actifs et 12 alliés) et interagit avec l'ensemble des acteurs concernés : institutions publiques (SEN-CSU, DGPSN, Ministère de la Famille et des Solidarités, Réseau des Parlementaires), partenaires (Union européenne, WSM, Mutualité Chrétienne, DGD) et réseaux internationaux (INSP!R International)."
    );
    parts.push(
      "Nos travaux s'articulent autour de 4 missions stratégiques, 5 groupes de plaidoyer et des Cellules de veille citoyenne (CVC) dans les régions."
    );
  }

  if (webSnippets.length > 0) {
    parts.push(
      platformFacts.length > 0
        ? "\nCompléments issus de la recherche en ligne :"
        : "Voici les résultats de ma recherche en ligne sur la protection sociale au Sénégal :"
    );
    for (const s of webSnippets.slice(0, 3)) {
      parts.push(`• ${s.replace(/^\[(Web|Encyclopédie)\]\s*/, "")}`);
    }
  }

  if (parts.length === 0) {
    parts.push(
      "Je suis Coumba, l'Assistante sociale virtuelle d'INSP!R Sénégal. Je n'ai pas trouvé de correspondance exacte pour cette formulation, mais je peux vous renseigner sur :\n" +
        "• Les 25 membres (13 membres actifs et 12 alliés), partenaires (Union européenne, WSM, DGD, MC) et institutions (SEN-CSU, DGPSN, MFS)\n" +
        "• Nos 4 missions stratégiques et nos 5 groupes de plaidoyer\n" +
        "• Les Cellules de veille citoyenne (CVC) et les bulletins n°3 et n°4\n" +
        "• La protection sociale au Sénégal (CSU, mutuelles de santé, bourses de sécurité familiale, Carte d'égalité des chances, IPM, IPRES, CSS)\n\n" +
        "Pour un accompagnement personnalisé, contactez la coordination nationale (Anna Gueye) au (+221) 77 554 56 80."
    );
  } else {
    parts.push(
      "\nPour un accompagnement humain ou une orientation officielle, la coordination nationale INSP!R Sénégal (Anna Gueye) est joignable au (+221) 77 554 56 80."
    );
  }

  return parts.join("\n").replace(/—/g, ",");
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      message?: string;
      history?: ChatMessage[];
      enableWebSearch?: boolean;
      lang?: "auto" | "fr" | "wo";
    };
    const message = String(body?.message || "").trim().slice(0, 1000);
    const history = Array.isArray(body?.history) ? body.history.slice(-8) : [];
    const enableWebSearch = body?.enableWebSearch !== false;
    const targetLang = detectAssistantLanguage(message, body?.lang, history);

    if (!message) {
      return NextResponse.json({ error: "Veuillez saisir votre question." }, { status: 400 });
    }

    const platform = searchPlatformContext(message);

    // Recherche web en direct si la question est substantielle (hors simple bonjour/merci)
    const isSmallTalk =
      /^(bonjour|bonsoir|salut|hello|salam|salaam|nanga def|merci|jerejef)/i.test(message) &&
      message.length < 35;

    const web =
      enableWebSearch && !isSmallTalk
        ? await searchWebLive(message)
        : { snippets: [], sources: [] };

    const systemPrompt = buildSystemContext(platform.facts, web.snippets, targetLang);

    // 1. Priorité Gemini 2.5 Flash (+ Google Search Grounding) si GEMINI_API_KEY configurée
    // 2. Sinon LLM OpenAI-compatible (LLM_API_KEY / Groq / OpenAI) avec RAG INSP!R + Brave Search
    // 3. Fallback intelligent hors-ligne garanti 100% disponible
    const geminiResult = await askGeminiWithGrounding(systemPrompt, history, message);
    const openAiResult = !geminiResult
      ? await askOpenAICompatibleLLM(systemPrompt, history, message)
      : null;

    const llmUsed = Boolean(geminiResult || openAiResult);
    const llmModel = geminiResult
      ? "gemini-2.5-flash"
      : openAiResult?.model || "rag-local";

    const reply =
      geminiResult?.reply ||
      openAiResult?.reply ||
      buildSmartFallbackReply(message, platform.facts, web.snippets, targetLang);

    const allSources: SourceLink[] = [
      ...platform.links,
      ...(geminiResult?.webSources || []),
      ...web.sources,
    ];
    const dedupSources: SourceLink[] = [];
    const seen = new Set<string>();
    for (const s of allSources) {
      if (!seen.has(s.url)) {
        seen.add(s.url);
        dedupSources.push(s);
      }
    }

    return NextResponse.json({
      reply,
      replyLang: targetLang,
      sources: dedupSources.slice(0, 6),
      webUsed: Boolean(
        (geminiResult?.webSources && geminiResult.webSources.length > 0) ||
          web.sources.length > 0
      ),
      llmUsed,
      model: llmModel,
    });
  } catch (err) {
    console.error("[api/assistant] error:", err);
    return NextResponse.json(
      {
        reply:
          "Une erreur temporaire s'est produite. Vous pouvez réessayer dans un instant ou contacter directement la coordination nationale d'INSP!R Sénégal (Anna Gueye) au (+221) 77 554 56 80.",
        sources: [{ title: "Nous contacter", url: "/contact", type: "plateforme" }],
        webUsed: false,
      },
      { status: 200 }
    );
  }
}
