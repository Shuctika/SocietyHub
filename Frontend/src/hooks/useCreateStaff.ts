import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { adminApi } from "../api/adminApi";

export function useCreateStaff() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: adminApi.createStaff,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["admin-staff"],
      });
    },
  });
}