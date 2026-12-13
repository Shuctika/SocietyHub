import { useQuery } from "@tanstack/react-query";
import { adminApi } from "../api/adminApi";

export function useAdminStaff() {
  return useQuery({
    queryKey: ["admin-staff"],
    queryFn: adminApi.getStaff,
  });
}