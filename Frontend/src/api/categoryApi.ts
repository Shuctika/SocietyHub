import axiosClient from "./axiosClient";
import type {
  Category,
  CreateCategoryDto,
} from "../types/Category";

export const categoryApi = {
  // Admin creates a category
  createCategory: (dto: CreateCategoryDto) =>
    axiosClient
      .post<string>(
        "admin/categories",
        dto
      )
      .then((res) => res.data),

  getAdminCategories: () =>
    axiosClient
      .get<Category[]>(
        "admin/categories"
      )
      .then((res) => res.data),

  // Resident
  getCategories: () =>
    axiosClient
      .get<Category[]>(
        "categories"
      )
      .then((res) => res.data),
};