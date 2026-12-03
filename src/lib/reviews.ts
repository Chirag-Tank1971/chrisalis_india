// TODO(client): replace with real Google reviews (copy text + first name + initial).
// Never publish invented reviews — these placeholders are deliberately obvious.

export type Review = { text: string; name: string; source: string; placeholder?: boolean };

export const reviews: Review[] = Array.from({ length: 6 }, (_, i) => ({
  text: "Paste a real customer review from Google here — a line about the collection, the styling help or the store experience.",
  name: `Customer ${i + 1}`,
  source: "Google",
  placeholder: true,
}));
