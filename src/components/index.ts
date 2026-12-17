import express, { type Request, type Response } from "express";
import { type RegisterData, RegisterDataSchema } from "../schemas/schemas.ts"
import { type LoginData, LoginDataSchema } from "../schemas/schemas.ts"
import { z } from "zod"
import { registerUser } from "./register/register.ts"
import { loginUser } from "./login/login.ts"
import { requireAuth } from "../middlewares/authMiddleware.ts";

const app = express()

app.use(express.json())

process.loadEnvFile();

app.get("/", (req: Request, res: Response) => {
  res.send("Hellooooo, welcome to the login app, the interface will be done soon... I hope")
})

app.post("/register", async (req: Request, res: Response) => {
  const parsedInput = RegisterDataSchema.safeParse(req.body)

  if (!parsedInput.success) {
    return res.status(400).json({
      error: 'Invalid data',
      details: z.flattenError(parsedInput.error).fieldErrors,
    })
  }

  try {
    const registerData: RegisterData = parsedInput.data
    const newUser = await registerUser(registerData)
    return res.status(201).json(newUser)
  } catch (error) {
    if (error instanceof Error && error.message === "Email already exists") {
      return res.status(409).json({
        error: "Email already exists"
      })
    }
    console.error(error)
    return res.status(500).json({
      error: "Internal server error"
    })
  }
})

app.post("/login", async (req: Request, res: Response) => {
  const parsedInput = LoginDataSchema.safeParse(req.body)

  if (!parsedInput.success) {
    return res.status(400).json({
      error: "Invalid data",
      details: z.flattenError(parsedInput.error).fieldErrors
    })
  }

  try {
    const loginData: LoginData = parsedInput.data
    const loginResponse = await loginUser(loginData)
    return res.status(200).json(loginResponse)
  } catch (error) {
    if (error instanceof Error && error.message === "Invalid_Password") {
      return res.status(401).json({
        error: "Invalid credentials"
      })
    }
    return res.status(500).json({
      error: "Internal server error"
    })
  }
})

app.use(requireAuth)

app.get("/dashboard", (req: Request, res: Response) => {
  console.log("Welcome to the dashboard")
  return res.status(200).json({
    message: "Welcome to the dasboard mf"
  })
})

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`)
})
