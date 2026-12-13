import { useQuery } from "@tanstack/react-query";
import { staffApi } from "../api/staffApi";

export function useComplaints() {
  return useQuery({
    queryKey: ["staff-complaints"],
    queryFn: staffApi.getAssignedComplaints,
    staleTime: 30 * 1000,
  });
}