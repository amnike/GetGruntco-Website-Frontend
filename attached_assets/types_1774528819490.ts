export const TABS = [
  { key: "idea", label: "Business Idea" },
  { key: "logo", label: "Logo & Website" },
  { key: "app", label: "Build An App" },
  { key: "customers", label: "More Customers" },
  { key: "products", label: "Top Selling Products" },
] as const;

export type TabKey = (typeof TABS)[number]["key"];
