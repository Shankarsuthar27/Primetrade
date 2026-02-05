import { z } from "zod";

export const signupSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  password: z.string().min(8, "Password must be at least 8 chars")
    .regex(/[A-Z]/, "Password needs 1 uppercase")
    .regex(/[0-9]/, "Password needs 1 number")
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(1, "Password required")
});

export const updateProfileSchema = z.object({
  name: z.string().min(2).optional(),
  email: z.string().email().optional()
});

export const taskCreateSchema = z.object({
  title: z.string().min(1, "Title is required"),
  status: z.enum(["todo", "doing", "done"]).optional(),
  priority: z.enum(["low", "medium", "high"]).optional()
});

export const taskUpdateSchema = taskCreateSchema.partial();
