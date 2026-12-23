/*! MIT License. Copyright (c) 2026 Elia Kuratli. Full text: components/casulo/LICENSE */
// Rewritten for Casulo: portraits are drawn here, so nothing loads from another site.
const people = ["Ana Prates", "Rui Sena", "Lia Couto", "Tomas Reis", "Ines Vale", "Hugo Pinto", "Marta Dias", "Noah Brito"];
const tones = [["#5f97ff", "#2b3f9e"], ["#a57bff", "#4a2f9b"], ["#2fae9b", "#14574f"], ["#ef8a45", "#8a3f12"], ["#e0679f", "#7a2450"], ["#7c93c8", "#33446f"]] as const;

/** A drawn portrait that stays the same for the same person. Pass your own image address to replace it. */
export function v2Avatar(seed: string | number, size: 96 | 192 = 96): string {
  const key = typeof seed === "number" ? people[Math.abs(Math.trunc(seed)) % people.length]! : seed.trim();
  let hash = 0;
  for (const char of key) hash = (Math.imul(hash, 31) + char.charCodeAt(0)) >>> 0;
  const [light, dark] = tones[hash % tones.length]!;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 96 96"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs><rect width="96" height="96" fill="url(#g)"/><g fill="#fff" fill-opacity=".86"><circle cx="48" cy="38" r="17"/><path d="M14 98c2-24 16-36 34-36s32 12 34 36z"/></g></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export const v2Avatars = people.map(name => v2Avatar(name));
