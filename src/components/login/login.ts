import { type LoginData } from "../../schemas/schemas.ts";
import jwt, { type SignOptions } from "jsonwebtoken";
import bcrypt from "bcrypt";

process.loadEnvFile();

interface User {
  id: string,
  email: string,
  hashedPassword: string,
  createdAt: Date
}

interface LoginReturn {
  id: string,
  email: string,
  tokenJWT: string
}

const user: User = {
  id: "f47ac10b-58cc-4372-a567-0e02b2c3d479",
  email: "test@mail.com",
  hashedPassword: "$2b$10$L1HdwHqP9L7ALtRi3kA.5e3tqAIgYAtypqqAVhWuEnp3z0E18C0mK",
  createdAt: new Date("2025-07-14T18:32:45.120Z")
}

let database = new Map<string, User>([
  ["test@mail.com", user]
]);

export async function loginUser(input: LoginData): Promise<LoginReturn> {
  const { email, password } = input;

  if (!database.has(email)) {
    throw new Error("Invalid_Credentials")
  }

  const userData = database.get(email)!

  const isMatch = await bcrypt.compare(password, userData.hashedPassword)

  if (!isMatch) {
    throw new Error("Invalid_Credentials")
  }

  const token = jwt.sign(
    { sub: userData.id },
    process.env.JWT_SECRET as string,
    { expiresIn: "15m" } satisfies SignOptions
  );

  return {
    id: userData.id,
    email: email,
    tokenJWT: token
  }
}
