import api from "./axios";

export const deleteTask = async (
  id: number
) => {

  const response = await api.delete(
    `/tasks/${id}`
  );

  return response.data;

};