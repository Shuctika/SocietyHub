import { useQuery } from "@tanstack/react-query";
import { categoryApi } from "../api/categoryApi";

export function useAdminCategories() {
  return useQuery({
    queryKey: ["admin-categories"],
    queryFn: categoryApi.getAdminCategories,
  });
}