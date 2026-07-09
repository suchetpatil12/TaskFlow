import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createTask } from "../api/createTaskApi";

export const useCreateTask = () => {

  const queryClient = useQueryClient();

  return useMutation({

    mutationFn: createTask,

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