import api from "./axios";

import type {
  DashboardResponse,
  ApiResponse,
} from "../types/dashboard";

export const getDashboard = async (): Promise<DashboardResponse> => {

  const response =
    await api.get<ApiResponse<DashboardResponse>>(
      "/dashboard"
    );

  return response.data.data;
};