import api from "./axios";

export interface Task {

  id: number;

  title: string;

  description: string;

  priority: string;

  status: string;

  dueDate: string;

  createdBy: string;

}

export interface TaskPage {

  content: Task[];

  totalElements: number;

  totalPages: number;

}

interface ApiResponse<T> {

  success: boolean;

  message: string;

  data: T;

}

export const getTasks = async (

  page: number,

  size: number,

  keyword: string,

  status: string,

  priority: string

): Promise<TaskPage> => {

  const params = new URLSearchParams();

  params.append("page", page.toString());

  params.append("size", size.toString());

  if (keyword.trim()) {

    params.append("keyword", keyword);

  }

  if (status) {

    params.append("status", status);

  }

  if (priority) {

    params.append("priority", priority);

  }

  const response =
    await api.get<ApiResponse<TaskPage>>(
      `/tasks?${params.toString()}`
    );

  return response.data.data;

};