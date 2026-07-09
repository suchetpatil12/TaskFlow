import { useState } from "react";
import { useForm } from "react-hook-form";

import {
  Alert,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  IconButton,
  InputAdornment,
  Link,
  Stack,
  TextField,
} from "@mui/material";

import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

import { useLogin } from "../../hooks/useLogin";

interface LoginFormData {
  email: string;
  password: string;
}

interface Props {
  goToRegister: () => void;
}

const LoginForm = ({
  goToRegister,
}: Props) => {

  const [showPassword, setShowPassword] = useState(false);

  const loginMutation = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>();

  const onSubmit = (data: LoginFormData) => {
    loginMutation.mutate(data);
  };

  return (

    <form onSubmit={handleSubmit(onSubmit)}>

      <Stack spacing={3}>

        {loginMutation.isError && (

          <Alert severity="error">

            Invalid email or password.

          </Alert>

        )}

        <TextField
          label="Email Address"
          fullWidth
          placeholder="you@example.com"
          autoComplete="email"
          {...register("email", {
            required: "Email is required",
          })}
          error={!!errors.email}
          helperText={errors.email?.message}
        />

        <TextField
          label="Password"
          fullWidth
          autoComplete="current-password"
          type={showPassword ? "text" : "password"}
          {...register("password", {
            required: "Password is required",
          })}
          error={!!errors.password}
          helperText={errors.password?.message}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">

                  <IconButton
                    edge="end"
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

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >

          <FormControlLabel
            control={<Checkbox />}
            label="Remember Me"
          />

          <Link
            href="#"
            underline="hover"
          >
            Forgot Password?
          </Link>

        </Box>

        <Button
          type="submit"
          variant="contained"
          fullWidth
          size="large"
          disabled={loginMutation.isPending}
          sx={{
            py: 1.6,
            borderRadius: 3,
            textTransform: "none",
            fontWeight: 700,
            fontSize: 16,
          }}
        >

          {loginMutation.isPending
            ? "Signing In..."
            : "Sign In"}

        </Button>
        <Box sx={{ textAlign: "center" }}>

          <Link
  component="button"
  underline="hover"
  onClick={goToRegister}
>
  Don't have an account? Create one
</Link>
        </Box>

      </Stack>

    </form>

  );

};

export default LoginForm;