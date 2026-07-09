import { removeToken } from "./token";

export const logout = () => {

  removeToken();

  localStorage.removeItem("role");

  localStorage.removeItem("fullName");

  localStorage.removeItem("email");

};

export const isAdmin = () => {

  return localStorage.getItem("role") === "ADMIN";

};

export const getUserName = () => {

  return localStorage.getItem("fullName") ?? "";

};

export const getUserEmail = () => {

  return localStorage.getItem("email") ?? "";

};

export const getUserRole = () => {

  return localStorage.getItem("role") ?? "";

};