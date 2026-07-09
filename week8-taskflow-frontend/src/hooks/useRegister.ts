import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

import { register } from "../api/authApi";
import { saveToken } from "../utils/token";

export const useRegister = () => {

  const navigate = useNavigate();

  return useMutation({

    mutationFn: register,

    onSuccess: (data) => {

      saveToken(data.accessToken);

      localStorage.setItem("role", data.role);

      localStorage.setItem("fullName", data.fullName);

      localStorage.setItem("email", data.email);

      navigate("/dashboard");

    },

    onError: (error) => {

      console.error("Registration Failed", error);

    },

  });

};