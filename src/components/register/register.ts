import { type RegisterData, type returnRegisterUser } from "../../schemas/schemas.ts"
import bcrypt from "bcrypt"
import { randomUUID } from 'node:crypto'

let database: Record<string, User> = {}

interface User {
  id: string,
  email: string,
  hashedPassword: string,
  createdAt: Date
}

async function hashPassword(password: string): Promise<string> {
  const saltRounds = 10;
  const hash = await bcrypt.hash(password, saltRounds)
  return hash
}

export async function registerUser(input: RegisterData): Promise<returnRegisterUser> {
  const { email, password } = input

  if (email in database) {
    throw new Error("Email already exists")
  }

  const hashedPassword = await hashPassword(password);

  const newUserId = randomUUID();

  const newUser: User = {
    id: newUserId,
    email: email,
    hashedPassword: hashedPassword,
    createdAt: new Date()
  }

  database[email] = newUser;

  return {
    id: newUser.id,
    email: newUser.email,
    createdAt: newUser.createdAt
  }
}
