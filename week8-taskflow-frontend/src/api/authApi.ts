import api from "./axios";

import type {
  LoginRequest,
  RegisterRequest,
  AuthResponse,
  ApiResponse,
} from "../types/auth";

export const login = async (
  request: LoginRequest
): Promise<AuthResponse> => {

  const response =
    await api.post<ApiResponse<AuthResponse>>(
      "/auth/login",
      request
    );

  return response.data.data;

};

export const register = async (
  request: RegisterRequest
): Promise<AuthResponse> => {

  const response =
    await api.post<ApiResponse<AuthResponse>>(
      "/auth/register",
      request
    );

  return response.data.data;

};