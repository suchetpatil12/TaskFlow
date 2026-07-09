import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

import { login } from "../api/authApi";
import { saveToken } from "../utils/token";
import axios from "axios";


export const useLogin = () => {

  const navigate = useNavigate();

  return useMutation({

    mutationFn: login,

    onSuccess: (data) => {

      saveToken(data.accessToken);

localStorage.setItem("role", data.role);

localStorage.setItem("fullName", data.fullName);

localStorage.setItem("email", data.email);

      navigate("/dashboard");

    },

   onError: (error) => {

  if (axios.isAxiosError(error)) {

    console.log("Status:", error.response?.status);
    console.log("Data:", error.response?.data);
    console.log("URL:", error.config?.url);

  } else {

    console.log(error);

  }

},

  });

};