/**
 * ============================================================
 *  COMMUNITY CONTRIBUTION INTEGRATION POINT
 * ============================================================
 * Contributions are currently validated and acknowledged on the frontend only.
 * Nothing is uploaded or stored in any dataset yet.
 *
 * To connect your own dataset service later, set
 *        VITE_CONTRIBUTION_API_URL=http://localhost:8000/contributions
 * in `frontend/.env.local`. The form will then POST multipart/form-data with
 * fields: photo, foodName, category, condition, timeSince, notes.
 * ============================================================
 */

import type { FreshnessCondition } from "@/lib/predict";

export interface ContributionInput {
  photo: File;
  foodName: string;
  category: string;
  condition: FreshnessCondition;
  timeSince?: string;
  notes?: string;
}

export interface ContributionReceipt {
  reference: string;
  sentToServer: boolean;
}

const CONTRIBUTION_API_URL: string | undefined = import.meta.env.VITE_CONTRIBUTION_API_URL;

export async function submitContribution(input: ContributionInput): Promise<ContributionReceipt> {
  const reference = `FF-${Date.now().toString(36).toUpperCase()}`;
  if (!CONTRIBUTION_API_URL) return { reference, sentToServer: false };

  const form = new FormData();
  form.append("photo", input.photo);
  form.append("foodName", input.foodName);
  form.append("category", input.category);
  form.append("condition", input.condition);
  if (input.timeSince) form.append("timeSince", input.timeSince);
  if (input.notes) form.append("notes", input.notes);
  const res = await fetch(CONTRIBUTION_API_URL, { method: "POST", body: form });
  if (!res.ok) throw new Error(`Contribution service responded with ${res.status}`);
  return { reference, sentToServer: true };
}

export const FOOD_OPTIONS: { name: string; category: string }[] = [
  { name: "Potato", category: "Vegetables" },
  { name: "Tomato", category: "Vegetables" },
  { name: "Onion", category: "Vegetables" },
  { name: "Spinach", category: "Leafy Greens" },
  { name: "Banana", category: "Fruits" },
  { name: "Apple", category: "Fruits" },
  { name: "Orange", category: "Fruits" },
  { name: "Milk", category: "Dairy" },
  { name: "Curd", category: "Dairy" },
  { name: "Bread", category: "Bakery" },
  { name: "Cooked Rice", category: "Cooked Food" },
  { name: "Dal", category: "Cooked Food" },
  { name: "Roti", category: "Cooked Food" },
  { name: "Other", category: "" },
];

export const CATEGORY_OPTIONS = [
  "Vegetables",
  "Leafy Greens",
  "Fruits",
  "Dairy",
  "Bakery",
  "Cooked Food",
  "Other",
];
