import { useQuery } from "@tanstack/react-query";

import { complaintApi } from "../api/complaintApi";

export function useComplaintHistory(
  complaintId: string
) {
  return useQuery({
    queryKey: ["complaint-history", complaintId],
    queryFn: () =>
      complaintApi.getComplaintHistory(complaintId),
    enabled: !!complaintId,
    staleTime: 30 * 1000,
  });
}