// Tinted-plate placeholders, same convention as reference-app/lib/member/dishes.ts: real dish
// photography isn't wired up (MEMBER-APP-TECHNICAL-PLAN.md section 6), so a dish is a coloured
// circle with a glyph, which is the documented fallback itself, not a stand-in invented here.
// Trimmed to only the dishes FE-08's 8 sample programmes actually reference.

export interface Dish {
  id: string;
  name: string;
  tint: string;
  ink: string;
  glyph: string;
}

function d(id: string, name: string, tint: string, glyph: string, ink = "#fff"): Dish {
  return { id, name, tint, ink, glyph };
}

export const DISHES: Record<string, Dish> = {
  kavya: d("kavya", "Kavya", "#ffb323", "\u{1F469}\u200D\u2695\uFE0F", "#0b2a2c"),
  bhindi: d("bhindi", "Bhindi sabzi", "#6b8f3e", "\u{1FAD1}"),
  cook: d("cook", "Cooking at home", "#b8863b", "\u{1F469}\u200D\u{1F373}"),
  walk: d("walk", "A walk", "#19b5a5", "\u{1F6B6}"),
  chana: d("chana", "Chana", "#b8863b", "\u{1FAD8}"),
  chai: d("chai", "Chai", "#9a6b3f", "\u{1F375}"),
  dalrice: d("dalrice", "Dal rice", "#d9a441", "\u{1F35B}"),
  lunch: d("lunch", "Lunch", "#d9a441", "\u{1F37D}\uFE0F"),
  balcony: d("balcony", "Evening", "#7a5a3a", "\u{1F307}"),
};

export function dish(id: string): Dish {
  return DISHES[id] || DISHES.dalrice;
}
