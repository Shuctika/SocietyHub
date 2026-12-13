import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { complaintApi } from "../api/complaintApi";

export function useCreateComplaint() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: complaintApi.createComplaint,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["my-complaints"],
      });
    },
  });
}