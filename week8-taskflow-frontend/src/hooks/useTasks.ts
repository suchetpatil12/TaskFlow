import { useQuery } from "@tanstack/react-query";
import { getTasks } from "../api/taskApi";

export const useTasks = (
  page: number,
  pageSize: number,
  keyword: string,
  status: string,
  priority: string
) => {

  return useQuery({

    queryKey: [
      "tasks",
      page,
      pageSize,
      keyword,
      status,
      priority,
    ],

    queryFn: () =>
      getTasks(
        page,
        pageSize,
        keyword,
        status,
        priority
      ),

    placeholderData: (previousData) => previousData,

    staleTime: 30000,

    gcTime: 300000,

    refetchOnWindowFocus: false,

    refetchOnReconnect: false,

  });

};