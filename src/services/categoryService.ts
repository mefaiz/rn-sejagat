import axios from "axios";
import { CATEGORIES } from "../../data/categories";

export interface Category {
  id: string;
  title: string;
  icon: string;
}

interface CategoriesResponse {
  data: {
    categories: Pick<Category, "id" | "title">[];
  };
}

const CATEGORY_ENDPOINT = "https://example.com/api/list-category";
const DEFAULT_ICON = "grid-outline";

const mergeCategoryIcons = (
  categories: Pick<Category, "id" | "title">[],
): Category[] => {
  return categories.map((category) => {
    const matched = CATEGORIES.find((item) => item.id === category.id);
    return {
      id: category.id,
      title: category.title,
      icon: matched?.icon ?? DEFAULT_ICON,
    };
  });
};

export const fetchCategories = async (): Promise<Category[]> => {
  try {
    const response = await axios.get<CategoriesResponse>(CATEGORY_ENDPOINT);
    const apiCategories = response.data.data.categories;
    if (apiCategories.length > 0) {
      return mergeCategoryIcons(apiCategories);
    }
  } catch {
    return CATEGORIES;
  }

  return CATEGORIES;
};
