import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { staffApi } from "../api/staffApi";

export function useStartWork() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (complaintId: string) =>
      staffApi.startWork(complaintId),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["staff-complaints"],
      });
    },
  });
}