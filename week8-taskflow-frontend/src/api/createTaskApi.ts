import api from "./axios";

export interface CreateTaskRequest {

  title: string;

  description: string;

  status: string;

  priority: string;

  dueDate: string;

}

interface ApiResponse<T> {

  success: boolean;

  message: string;

  data: T;

}

export const createTask = async (

  task: CreateTaskRequest

) => {

  const response = await api.post<ApiResponse<any>>(
    "/tasks",
    task
  );

  return response.data;
};