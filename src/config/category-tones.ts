import type { CategorySlug } from "@/data/catalog";

/** Each category's fixed surface colour (Design.md §9.2), so it is recognisable everywhere. */
export const categoryTone: Record<CategorySlug, string> = {
  "blended-spices": "bg-lavender",
  "ground-spices": "bg-sun-soft",
  "whole-spices": "bg-pink-soft",
  superfoods: "bg-mint",
  foodstuff: "bg-sky",
  "food-additives": "bg-white",
};
