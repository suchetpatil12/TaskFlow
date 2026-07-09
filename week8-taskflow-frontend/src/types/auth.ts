export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {

    accessToken: string;

    refreshToken: string;

    tokenType: string;

    fullName: string;

    email: string;

    role: string;

}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface RegisterRequest {

    fullName: string;

    email: string;

    password: string;

}