// src/services/dataCapture.js
import { db } from "../firebase";
import { addDoc, collection, serverTimestamp, doc, setDoc, updateDoc } from "firebase/firestore";

/**
 * Create ONE session doc that will hold everything.
 * Returns the new sessionId.
 */
export async function seedSessionMeta({
  deckId, deckName, ageRange, industry, roles, familiarity
}) {
  const uniqueId = (globalThis.crypto?.randomUUID?.() || Math.random().toString(36)).slice(0, 8);
  const ref = await addDoc(collection(db, "decks", deckId, "sessions"), {
    uniqueId,
    createdAt: serverTimestamp(),
    deckId,
    deckName,
    consent: true,
    ageRange,
    industry,
    roles,
    familiarity,
    top_3: [], bottom_3: [], policy_1: [], policy_2: [], ranking: []
  });
  return ref.id;
}

/**
 * Phase 1: write P / NP / M for the three cards shown in a round.
 * We store by *card name* so your table view has column-per-card.
 */
export async function savePhase1RoundByName({
  deckId, sessionId, round, pass, notPass, roundCards
}) {
  const sessionRef = doc(db, "decks", deckId, "sessions", sessionId);

  const names = (roundCards || []).map(c => c?.name).filter(Boolean);
  const namePass = pass?.name || null;
  const nameNP   = notPass?.name || null;
  const nameMid  = names.find(n => n !== namePass && n !== nameNP) || null;

  const patch = {};
  if (namePass) patch[namePass] = "P";
  if (nameNP)   patch[nameNP]   = "NP";
  if (nameMid)  patch[nameMid]  = "M";

  // Merge, so we only touch the 3 columns for this round.
  await setDoc(sessionRef, patch, { merge: true });
}

/**
 * Phase 2 & 3 lists (top_3, bottom_3, policy_1, policy_2)
 * `cards` must be objects with .name set in Game.jsx parsing.
 */
export async function saveListByName({ deckId, sessionId, field, cards }) {
  const sessionRef = doc(db, "decks", deckId, "sessions", sessionId);
  const names = (cards || []).map(c => c?.name).filter(Boolean);

  const outField =
    field === "top3"    ? "top_3" :
    field === "bottom3" ? "bottom_3" :
    field === "policy1" ? "policy_1" : "policy_2";

  await updateDoc(sessionRef, { [outField]: names });
}

/**
 * Phase 4 ranking: ["policy_1","no_policy","policy_2"]
 */
export async function saveRanking({ deckId, sessionId, ranking }) {
  const sessionRef = doc(db, "decks", deckId, "sessions", sessionId);
  await updateDoc(sessionRef, { ranking });
}