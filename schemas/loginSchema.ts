import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email" }),

  phone: z.string().regex(/^[0-9]{10}$/, "Phone must be 10 digits"),

  password: z
    .string()
    .min(6, { message: "Minimum 6 characters" })
    .regex(/[A-Z]/, { message: "Must include uppercase letter" })
    .regex(/[0-9]/, { message: "Must include a number" }),
});
