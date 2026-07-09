import { useState } from "react";
import { useForm } from "react-hook-form";

import {
  Alert,
  Box,
  Button,
  IconButton,
  InputAdornment,
  Link,
  Stack,
  TextField,
} from "@mui/material";

import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";



import { useRegister } from "../../hooks/useRegister";

interface RegisterFormData {

  fullName: string;

  email: string;

  password: string;

  confirmPassword: string;

}

interface Props {

  goToLogin: () => void;

}

const RegisterForm = ({
  goToLogin,
}: Props) => {

  const [showPassword, setShowPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const registerMutation = useRegister();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterFormData>();

  const password = watch("password");

  const onSubmit = (data: RegisterFormData) => {

    registerMutation.mutate({

      fullName: data.fullName,

      email: data.email,

      password: data.password,

    });

  };

  return (

    <form onSubmit={handleSubmit(onSubmit)}>

      <Stack spacing={3}>

        {registerMutation.isError && (

          <Alert severity="error">

            Registration Failed

          </Alert>

        )}

        <TextField
          label="Full Name"
          fullWidth
          {...register("fullName", {
            required: "Full Name is required",
          })}
          error={!!errors.fullName}
          helperText={errors.fullName?.message}
        />

        <TextField
          label="Email Address"
          fullWidth
          {...register("email", {
            required: "Email is required",
          })}
          error={!!errors.email}
          helperText={errors.email?.message}
        />

        <TextField
          label="Password"
          type={showPassword ? "text" : "password"}
          fullWidth
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 6,
              message: "Minimum 6 characters",
            },
          })}
          error={!!errors.password}
          helperText={errors.password?.message}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">

                  <IconButton
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                  >
                    {showPassword
                      ? <VisibilityOff />
                      : <Visibility />}
                  </IconButton>

                </InputAdornment>
              ),
            },
          }}
        />

        <TextField
          label="Confirm Password"
          type={
            showConfirmPassword
              ? "text"
              : "password"
          }
          fullWidth
          {...register("confirmPassword", {
            required: "Confirm Password is required",
            validate: (value) =>
              value === password ||
              "Passwords do not match",
          })}
          error={!!errors.confirmPassword}
          helperText={
            errors.confirmPassword?.message
          }
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">

                  <IconButton
                    onClick={() =>
                      setShowConfirmPassword(
                        !showConfirmPassword
                      )
                    }
                  >
                    {showConfirmPassword
                      ? <VisibilityOff />
                      : <Visibility />}
                  </IconButton>

                </InputAdornment>
              ),
            },
          }}
        />

        <Button
          type="submit"
          variant="contained"
          fullWidth
          size="large"
          disabled={registerMutation.isPending}
          sx={{
            py: 1.6,
            borderRadius: 3,
            textTransform: "none",
            fontWeight: 700,
          }}
        >
          {registerMutation.isPending
            ? "Creating..."
            : "Create Account"}
        </Button>

        <Box sx={{ textAlign: "center" }}>

          <Link
  component="button"
  underline="hover"
  onClick={goToLogin}
>
  Already have an account? Sign In
</Link>

        </Box>

      </Stack>

    </form>

  );

};

export default RegisterForm;