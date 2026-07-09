import api from "./axios";
import type { TaskForm } from "../components/task/TaskDialog";

export const updateTask = async (
  task: TaskForm
) => {

  const response = await api.put(
    `/tasks/${task.id}`,
    task
  );

  return response.data;

};