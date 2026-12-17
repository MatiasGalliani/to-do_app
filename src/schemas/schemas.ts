import { z } from "zod"

export const RegisterDataSchema = z.object({
  email: z.email("Invalid email").toLowerCase().trim().min(1),
  password: z.string().min(8).max(72)
})

export const LoginDataSchema = z.object({
  email: z.email("Invalid email").toLowerCase().trim().min(1),
  password: z.string().min(8).max(72)
})

export const returnRegisterUserSchema = z.object({
  id: z.string().min(1),
  email: z.email(),
  createdAt: z.date()
})

export type LoginData = z.infer<typeof LoginDataSchema>
export type returnRegisterUser = z.infer<typeof returnRegisterUserSchema>
export type RegisterData = z.infer<typeof RegisterDataSchema>
