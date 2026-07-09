import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateTask } from "../api/updateTaskApi";

export const useUpdateTask = () => {

  const queryClient = useQueryClient();

  return useMutation({

    mutationFn: updateTask,

    onSuccess: () => {

      queryClient.invalidateQueries({
        queryKey: ["tasks"],
      });

      queryClient.invalidateQueries({
        queryKey: ["dashboard"],
      });

    },

  });

};