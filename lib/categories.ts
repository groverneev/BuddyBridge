export const CATEGORIES = [
  { id: "tech", label: "Tech Help" },
  { id: "household", label: "Household Tasks" },
  { id: "errands", label: "Errands" },
  { id: "companionship", label: "Companionship" },
  { id: "paperwork", label: "Paperwork & Forms" },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];

export function getCategoryLabel(id: string): string {
  return CATEGORIES.find((c) => c.id === id)?.label ?? id;
}
