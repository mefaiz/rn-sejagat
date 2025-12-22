export const CATEGORIES = [
  { id: "1", label: "Physical Therapy", icon: "walk-outline" },
  { id: "2", label: "Geriatric Care", icon: "man-outline" },
  { id: "3", label: "Special Needs Care", icon: "accessibility-outline" },
  { id: "4", label: "Special Education", icon: "school-outline" },
  { id: "5", label: "Home Care", icon: "home-outline" },
  { id: "6", label: "Mental Health", icon: "heart-outline" },
  { id: "7", label: "Care Packages", icon: "gift-outline" },
  { id: "8", label: "Family Care", icon: "people-outline" },
];

export type CategoryItem = (typeof CATEGORIES)[number];
