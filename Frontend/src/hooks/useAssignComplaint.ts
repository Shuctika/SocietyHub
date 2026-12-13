import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { adminApi } from "../api/adminApi";

import {
  useNotification,
} from "../context/NotificationContext";

import type { AssignComplaintDto } from "../types/ComplaintAssign";

export function useAssignComplaint() {
  const queryClient = useQueryClient();

  const {
    showNotification,
  } = useNotification();

  return useMutation({
    mutationFn: ({
      complaintId,
      dto,
    }: {
      complaintId: string;
      dto: AssignComplaintDto;
    }) =>
      adminApi.assignComplaint(
        complaintId,
        dto
      ),

    onSuccess: () => {
      showNotification(
        "Staff assigned successfully!",
        "success"
      );

      queryClient.invalidateQueries({
        queryKey: ["admin-complaints"],
      });

      queryClient.invalidateQueries({
        queryKey: ["my-complaints"],
      });
    },

    onError: () => {
      showNotification(
        "Failed to assign staff.",
        "error"
      );
    },
  });
}