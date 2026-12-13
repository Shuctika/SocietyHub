import { useQuery } from "@tanstack/react-query";
import { adminApi } from "../api/adminApi";

export function useAdminComplaints() {
  return useQuery({
    queryKey: ["admin-complaints"],
    queryFn: adminApi.getComplaints,
  });
}