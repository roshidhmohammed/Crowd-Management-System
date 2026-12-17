import type { LoginInput } from "../schemas/loginInput";
import { api } from "../../../lib/axios";
import { setAccessToken } from "./authToken";
import type { LoginResponse } from "../types";

export async function handleLogin(input: LoginInput): Promise<void> {
  const response = await api.post<LoginResponse>("/auth/login", input, {
    withCredentials: false,
  });

  if (typeof response.data?.token !== "string" || !response.data.token.trim()) {
    throw new Error("The login response did not include an access token.");
  }

  setAccessToken(response.data.token);
}
