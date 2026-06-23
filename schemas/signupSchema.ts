import z from "zod";

export const signUpSchema = z.object({
  name: z.string(),
  email: z.string().email({ message: "Invalid Email Address" }),
  phone: z.string().regex(/^[0-9]{10}$/, "Phone must be 10 digits"),
  age: z.number(),
  bloodgroup: z.string(),
  password: z
    .string()
    .min(6, { message: "Minimum 6 characters" })
    .regex(/[A-Z]/, { message: "Must include uppercase letter" })
    .regex(/[0-9]/, { message: "Must include a number" }),
});
