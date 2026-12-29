import { fetchJson } from "@/api/client";

export interface AuthUser {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image: string;
  gender?: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginResponse extends AuthUser, AuthTokens {}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}

export async function registerMock(_request: RegisterRequest): Promise<void> {
  await new Promise<void>((resolve) => {
    setTimeout(resolve, 800);
  });
}

export function login(username: string, password: string, signal?: AbortSignal) {
  return fetchJson<LoginResponse>("/auth/login", {
    method: "POST",
    body: { username, password, expiresInMins: 60 },
    signal,
  });
}

export function getCurrentUser(accessToken: string, signal?: AbortSignal) {
  return fetchJson<AuthUser>("/auth/me", {
    headers: { Authorization: `Bearer ${accessToken}` },
    signal,
  });
}

export function refreshAccessToken(
  refreshToken: string,
  signal?: AbortSignal,
) {
  return fetchJson<AuthTokens>("/auth/refresh", {
    method: "POST",
    body: { refreshToken, expiresInMins: 60 },
    signal,
  });
}
