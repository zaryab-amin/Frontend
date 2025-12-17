// SetPassword.jsx
import { useForm } from "@mantine/form";
import { Button, Title, Container, Box, PasswordInput, Text, Group, ActionIcon } from "@mantine/core";
import { showErrorNotification, showSuccessNotification } from "../../components/CustomToast";
import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { api } from "../../config/api";
import { IconEye, IconEyeOff } from "@tabler/icons-react";

export default function SetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const form = useForm({
    initialValues: { password: "", confirmPassword: "" },
    validate: {
      password: (value) =>
        value.length < 6 ? "Password must be at least 6 characters" : null,
      confirmPassword: (value, values) =>
        value !== values.password ? "Passwords do not match" : null,
    },
  });

  const handleSubmit = async (values) => {
    if (!token) {
      showErrorNotification("Invalid link");
      return;
    }

    try {
      setIsLoading(true);

      const response = await api.post("/auth/set-password", {
        token,
        password: values.password,
      });

      console.log("API Response:", response.data);
      const { token: jwt, user } = response.data;

      console.log("JWT:", jwt);
      console.log("Access Token:", jwt?.accessToken);

      // SUCCESS MESSAGE
      showSuccessNotification(
        "Password set successfully! You can now log in with your email and password."
      );

      // DO NOT AUTO LOGIN — CLEAR ANY OLD TOKEN
      localStorage.clear();

      // REDIRECT TO LOGIN PAGE
      setTimeout(() => navigate("/"), 2000);

    } catch (error) {
      console.error("Set password error:", error.response?.data);
      showErrorNotification(
        error.response?.data?.message || "Failed to set password"
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (!token) {
    return (
      <Container size="sm" className="bg-[var(--bgGrey)] text-white p-8 text-center">
        <Title order={2}>Invalid Link</Title>
        <Text>Please request a new one.</Text>
      </Container>
    );
  }

  const isValid = form.isValid() && !form.getInputProps("password").error && !form.getInputProps("confirmPassword").error;

  return (
    <Container size="sm" className="bg-[var(--bgGrey)] text-white p-8 min-h-screen flex items-center justify-center">
      <Box w={400} className="bg-[#1a1a1a] p-6 rounded-xl shadow-lg">
        <Title order={2} className="text-center mb-2">Set Your Password</Title>
        <Text size="sm" color="gray" className="text-center mb-6">
          Create a secure password to complete registration.
        </Text>

        <form onSubmit={form.onSubmit(handleSubmit)}>
          {/* PASSWORD INPUT WITH SHOW/HIDE */}
          <PasswordInput
            label="New Password"
            placeholder="••••••••"
            required
            {...form.getInputProps("password")}
            visibilityToggleIcon={({ reveal }) =>
              reveal ? (
                <ActionIcon size="sm" onClick={() => setShowPassword(false)}>
                  <IconEyeOff size={16} />
                </ActionIcon>
              ) : (
                <ActionIcon size="sm" onClick={() => setShowPassword(true)}>
                  <IconEye size={16} />
                </ActionIcon>
              )
            }
            visible={showPassword}
            styles={{
              label: { color: "white" },
              input: {
                backgroundColor: "#3a3a3a",
                color: "white",
                borderColor: "#4b4b4b",
                "&:focus": { borderColor: "#427A8A" },
              },
              error: { color: "#ff4d4d" },
            }}
            mb="md"
          />

          {/* CONFIRM PASSWORD */}
          <PasswordInput
            label="Confirm Password"
            placeholder="••••••••"
            required
            {...form.getInputProps("confirmPassword")}
            visibilityToggleIcon={({ reveal }) =>
              reveal ? (
                <ActionIcon size="sm" onClick={() => setShowConfirm(false)}>
                  <IconEyeOff size={16} />
                </ActionIcon>
              ) : (
                <ActionIcon size="sm" onClick={() => setShowConfirm(true)}>
                  <IconEye size={16} />
                </ActionIcon>
              )
            }
            visible={showConfirm}
            styles={{
              label: { color: "white" },
              input: {
                backgroundColor: "#3a3a3a",
                color: "white",
                borderColor: "#4b4b4b",
                "&:focus": { borderColor: "#427A8A" },
              },
              error: { color: "#ff4d4d" },
            }}
            mb="lg"
          />

          {/* DISABLED UNTIL VALID */}
          <Button
            fullWidth
            type="submit"
            loading={isLoading}
            disabled={!isValid || isLoading}
            className={`!bg-[var(--primaryBlue)] text-white rounded-xl transition-all ${
              !isValid || isLoading ? "opacity-50 cursor-not-allowed" : "hover:opacity-90"
            }`}
          >
            {isLoading ? "Setting Password..." : "Set Password"}
          </Button>
        </form>

        <Text size="xs" color="gray" className="text-center mt-4">
          After setting password, you will be redirected to login.
        </Text>
      </Box>
    </Container>
  );
}