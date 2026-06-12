const PROFILE_KEY = "odysseyProfile";

const TRAIT_KEYS = [
  "analytical",
  "creativity",
  "leadership",
  "social",
  "risk",
  "curiosity"
];

/**
 * Loaded from localStorage (Quiz currently stores raw scores).
 */
export function loadOdysseyRawProfile() {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function normalizeOdysseyProfile(raw) {
  const base = Object.fromEntries(
    TRAIT_KEYS.map((k) => [k, typeof raw?.[k] === "number" ? raw[k] : 0])
  );

  // Map to the "living profile" shape described in the spec.
  // For now: just return the normalized traits.
  return {
    traits: base,
    // Convenience fields for future layers.
    topTraits: [...TRAIT_KEYS]
      .map((k) => ({ trait: k, value: base[k] }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 3)
      .map((x) => x.trait)
  };
}

export function loadOdysseyProfile() {
  const raw = loadOdysseyRawProfile();
  if (!raw) return null;
  return normalizeOdysseyProfile(raw);
}

export function pickTrait(profile, fallbackTrait) {
  if (!profile?.traits) return fallbackTrait;
  const entries = Object.entries(profile.traits);
  if (entries.length === 0) return fallbackTrait;
  return entries.sort((a, b) => b[1] - a[1])[0]?.[0] ?? fallbackTrait;
}

