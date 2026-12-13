import { useMutation } from "@tanstack/react-query";
import { categoryApi } from "../api/categoryApi";
import type { CreateCategoryDto } from "../types/Category";

export function useCreateCategory() {
  return useMutation({
    mutationFn: (data: CreateCategoryDto) =>
      categoryApi.createCategory(data),
  });
}