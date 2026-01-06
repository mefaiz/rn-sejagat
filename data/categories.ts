export const CATEGORIES = [
  { id: "1", title: "Physical Therapy", icon: "walk-outline" },
  { id: "2", title: "Geriatric Care", icon: "man-outline" },
  { id: "3", title: "Special Needs Care", icon: "accessibility-outline" },
  { id: "4", title: "Special Education", icon: "school-outline" },
  { id: "5", title: "Home Care", icon: "home-outline" },
  { id: "6", title: "Mental Health", icon: "heart-outline" },
  { id: "7", title: "Care Packages", icon: "gift-outline" },
  { id: "8", title: "Family Care", icon: "people-outline" },
];

export type CategoryItem = (typeof CATEGORIES)[number];
