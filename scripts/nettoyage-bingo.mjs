// Kaizo Atlas — Version 2.2.1
// Nettoyage hebdomadaire du Bingo Kaizo Atlas.
// Mardi 00h00 UTC (via .github/workflows/nettoyage-bingo.yml).
// Garde les entrées des gagnants du badge et du shiny pour les semaines passées.
import fs from "node:fs";
import { pathToFileURL } from "node:url";

const SEUIL_BADGE = 10;
const SEUIL_SHINY = 6;
const TYPES_BINGO =
  "Normal,Combat,Vol,Poison,Sol,Roche,Insecte,Spectre,Acier,Feu,Eau,Plante,Électrik,Psy,Glace,Dragon,Ténèbres".split(
    ",",
  );
const LIGNES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
const SUPABASE_URL_DEFAUT = "https://oqrhdazacnfmteavahuf.supabase.co";

export function chargerDonnees() {
  const src = fs.readFileSync(new URL("../app.js", import.meta.url), "utf8");
  const all = src.match(/const ALL = (\[[\s\S]*?\]);/);
  if (!all) throw new Error("Liste ALL introuvable dans app.js");
  const debutFormes = src.indexOf("const FORMES =");
  const ligneFormeDe = src.indexOf("const formeDe =");
  if (debutFormes < 0 || ligneFormeDe < 0) throw new Error("Formes introuvables dans app.js");
  const finFormeDe = src.indexOf("\n", ligneFormeDe);
  const formes = src.slice(debutFormes, finFormeDe);
  const debutTypes = src.indexOf("const TN =");
  const debutTopt = src.indexOf("const topt =", debutTypes);
  if (debutTypes < 0 || debutTopt < 0) throw new Error("Types/BST introuvables dans app.js");
  const types = src.slice(debutTypes, debutTopt);
  const code = `${all[0]}\n${formes}\n${types}\nreturn { ALL, formeDe, TY, TYN, BST };`;
  return new Function(code)();
}

export const lundi = (recul = 0, maintenant = new Date()) => {
  const d = new Date(maintenant);
  d.setUTCHours(0, 0, 0, 0);
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7) - 7 * recul);
  return d.toISOString().slice(0, 10);
};

export function grille(semaine) {
  let g = 2166136261;
  for (const c of semaine) g = Math.imul(g ^ c.charCodeAt(0), 16777619) >>> 0;
  const hasard = (n) => {
    g = (Math.imul(g, 1664525) + 1013904223) >>> 0;
    return Math.floor((g / 4294967296) * n);
  };
  const types = [...TYPES_BINGO],
    tirer = () => types.splice(hasard(types.length), 1)[0];
  const cases = [
    ...Array.from({ length: 5 }, () => ({ type: tirer(), n: 1 })),
    { type: tirer(), n: 3 },
    { bst: 400, n: 2 },
    { type: tirer(), n: 2 },
    { bst: 350, n: 4 },
  ];
  for (let i = 8; i > 0; i--) {
    const j = hasard(i + 1);
    [cases[i], cases[j]] = [cases[j], cases[i]];
  }
  return cases;
}

export function coche(c, r, donnees) {
  const { ALL, formeDe, TY, TYN, BST } = donnees;
  const n = ALL.indexOf(r.pokemon) + 1,
    k = formeDe(r.pokemon);
  if ((!n && !k) || !(+r.bosses >= c.n)) return false;
  if (c.type)
    return (
      k
        ? k.types
        : (n > 649 || !["rbj", "oac", "rfvf", "emeraude", "platine", "hgss", "nb", "n2b2"].includes(r.game)
            ? TYN
            : TY)[n - 1] || []
    ).includes(c.type);
  if (c.bst) return (k ? k.bst : BST[n - 1]) <= c.bst;
  return r.game == c.jeu;
}

export function bilan(cases, runs, donnees) {
  const ok = cases.map((c) => runs.some((r) => coche(c, r, donnees))),
    k = ok.filter(Boolean).length;
  return { ok, points: k + 3 * LIGNES.filter((l) => l.every((i) => ok[i])).length + (k == 9 ? 10 : 0) };
}

export function classer(semaine, entrees, donnees) {
  const cases = grille(semaine),
    j = {};
  for (const e of entrees) (j[e.user_id] = j[e.user_id] || []).push(e);
  return Object.entries(j)
    .map(([uid, l]) => ({
      uid,
      ...bilan(cases, l, donnees),
      fin: l
        .map((e) => e.created_at)
        .sort()
        .pop(),
    }))
    .filter((x) => x.points)
    .sort((a, b) => b.points - a.points || String(a.fin).localeCompare(String(b.fin)));
}

// Utilisateurs à garder pour une semaine passée : gagnants du shiny ou du badge.
export function gagnantsSemaine(semaine, entrees, donnees) {
  const garder = new Set();
  const parJoueur = new Map();
  for (const e of entrees) {
    if (!parJoueur.has(e.user_id)) parJoueur.set(e.user_id, []);
    parJoueur.get(e.user_id).push(e);
  }
  for (const [uid, le] of parJoueur) {
    const b = classer(semaine, le, donnees);
    if (b.length && b[0].points >= SEUIL_SHINY) garder.add(uid);
  }
  const verifies = entrees.filter((e) => e.verified);
  const cl = verifies.length ? classer(semaine, verifies, donnees) : [];
  if (cl.length && cl[0].points >= SEUIL_BADGE) {
    cl.filter((x) => x.points === cl[0].points).forEach((x) => garder.add(x.uid));
  }
  return garder;
}

function creerClient() {
  const cle = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!cle) throw new Error("Secret SUPABASE_SERVICE_ROLE_KEY manquant.");
  const base = (process.env.SUPABASE_URL || SUPABASE_URL_DEFAUT).replace(/\/+$/, "");
  const entetes = { apikey: cle, Authorization: `Bearer ${cle}` };
  const requete = async (chemin, options = {}) => {
    const res = await fetch(`${base}/rest/v1/${chemin}`, {
      ...options,
      headers: { ...entetes, ...(options.headers || {}) },
    });
    if (!res.ok) {
      const texte = await res.text();
      throw new Error(`${options.method || "GET"} ${chemin} : ${res.status} ${texte}`);
    }
    const texte = await res.text();
    return texte ? JSON.parse(texte) : null;
  };
  return { requete };
}

async function chargerEntrees(client) {
  const toutes = [];
  let debut = 0;
  for (let page = 0; page < 500; page++) {
    const lot = await client.requete(
      `bingo_entries?select=id,user_id,week,game,pokemon,bosses,verified,has_shot,created_at&order=week.asc,id.asc&limit=1000&offset=${debut}`,
    );
    if (!Array.isArray(lot) || !lot.length) break;
    toutes.push(...lot);
    debut += lot.length;
  }
  return toutes;
}

async function supprimerIds(client, ids) {
  for (let i = 0; i < ids.length; i += 100) {
    const lot = ids.slice(i, i + 100);
    if (lot.some((id) => !/^[A-Za-z0-9_-]+$/.test(String(id)))) throw new Error("Identifiant Bingo invalide.");
    await client.requete(`bingo_entries?id=in.(${lot.join(",")})`, {
      method: "DELETE",
      headers: { Prefer: "return=minimal" },
    });
  }
}

export function calculerNettoyage(toutes, maintenant, donnees) {
  const idsDoublons = new Set();
  const groupes = new Map();
  for (const e of toutes) {
    const cle = [e.user_id, e.week, e.game, e.pokemon, e.bosses].join("|");
    if (!groupes.has(cle)) groupes.set(cle, []);
    groupes.get(cle).push(e);
  }
  const rang = (e) => (e.verified ? 0 : e.has_shot ? 1 : 2);
  for (const l of groupes.values()) {
    if (l.length < 2) continue;
    l.sort((a, b) => rang(a) - rang(b) || String(a.created_at).localeCompare(String(b.created_at)));
    for (const e of l.slice(1)) idsDoublons.add(e.id);
  }
  const restantes = toutes.filter((e) => !idsDoublons.has(e.id));
  const semaineActuelle = lundi(0, maintenant);
  const parSem = new Map();
  for (const e of restantes) {
    if (typeof e.week !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(e.week) || e.week >= semaineActuelle) continue;
    if (!parSem.has(e.week)) parSem.set(e.week, []);
    parSem.get(e.week).push(e);
  }
  const idsAnciens = new Set();
  let gagnants = 0;
  for (const [w, l] of parSem) {
    const garder = gagnantsSemaine(w, l, donnees);
    gagnants += garder.size;
    for (const e of l) if (!garder.has(e.user_id)) idsAnciens.add(e.id);
  }
  return {
    idsDoublons: [...idsDoublons],
    idsAnciens: [...idsAnciens],
    stats: {
      shots: toutes.filter((e) => e.verified && e.has_shot).length,
      doublons: idsDoublons.size,
      anciennes: idsAnciens.size,
      gagnants,
    },
  };
}

export async function nettoyer({ maintenant = new Date() } = {}) {
  const donnees = chargerDonnees();
  const client = creerClient();
  const toutes = await chargerEntrees(client);
  const { idsDoublons, idsAnciens, stats } = calculerNettoyage(toutes, maintenant, donnees);
  await client.requete("bingo_entries?verified=eq.true&shot=not.is.null", {
    method: "PATCH",
    headers: { "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify({ shot: null }),
  });
  await supprimerIds(client, idsDoublons);
  await supprimerIds(client, idsAnciens);
  return stats;
}

async function main() {
  const stats = await nettoyer();
  console.log(
    `Nettoyage Bingo terminé : ${stats.shots} capture(s), ${stats.doublons} doublon(s), ${stats.anciennes} vieille(s) entrée(s) supprimée(s), ${stats.gagnants} gagnant(s) conservé(s).`,
  );
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
