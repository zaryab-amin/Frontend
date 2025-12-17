import { z } from "zod";
import { createSafeEmail, createSafeStringValidator } from "../../../utils/validators";

export const userSchema = () => {
  return z.object({
    name: createSafeStringValidator()
      .min(2, { message: "User name must be at least 2 characters" })
      .max(100, { message: "User name must not be more than 100 characters" }),
    email: createSafeEmail(),
    role: createSafeStringValidator()
      .min(2, { message: "Role must be at least 2 characters" })
      .max(100, { message: "Role must not be more than 100 characters" }),
    userType: createSafeStringValidator()
      .min(2, { message: "User type must be at least 2 characters" })
      .max(100, { message: "User type must not be more than 100 characters" }),
  })
}