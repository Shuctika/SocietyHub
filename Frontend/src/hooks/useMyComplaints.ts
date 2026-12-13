import { useQuery } from "@tanstack/react-query";
import { complaintApi } from "../api/complaintApi";

export function useMyComplaints() {
  return useQuery({
    queryKey: ["my-complaints"],
    queryFn: complaintApi.getMyComplaints,
    staleTime: 30 * 1000,
  });
}