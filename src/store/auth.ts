import { create } from "zustand";

import {
  getCurrentUser,
  login as loginRequest,
  refreshAccessToken,
  type AuthTokens,
  type AuthUser,
} from "@/api/auth";
import { ApiError } from "@/api/client";
import {
  clearTokens,
  getStoredTokens,
  saveTokens,
} from "@/services/authStorage";

export type AuthStatus = "restoring" | "authenticated" | "unauthenticated";

const NETWORK_ERROR_MESSAGE =
  "网络异常，无法恢复登录状态，请检查网络后重试。";
const SERVER_ERROR_MESSAGE = "会话恢复失败，请稍后重试。";
const SESSION_EXPIRED_MESSAGE = "登录已过期，请重新登录。";

interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  refreshToken: string | null;
  status: AuthStatus;
  authError: string | null;
  canRetryRestore: boolean;
  login: (username: string, password: string) => Promise<void>;
  restoreSession: () => Promise<void>;
  logout: () => Promise<void>;
}

let restorePromise: Promise<void> | null = null;

function isUnauthorized(error: unknown): boolean {
  return (
    error instanceof ApiError &&
    (error.status === 401 || error.status === 403)
  );
}

function isRefreshRejected(error: unknown): boolean {
  return (
    error instanceof ApiError &&
    (error.status === 400 || error.status === 401 || error.status === 403)
  );
}

function getRestoreErrorMessage(error: unknown): string {
  return error instanceof ApiError && error.status === undefined
    ? NETWORK_ERROR_MESSAGE
    : SERVER_ERROR_MESSAGE;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  accessToken: null,
  refreshToken: null,
  status: "restoring",
  authError: null,
  canRetryRestore: false,

  login: async (username, password) => {
    set({ authError: null, canRetryRestore: false });

    const response = await loginRequest(username, password);
    const { accessToken, refreshToken, ...user } = response;

    await saveTokens({ accessToken, refreshToken });
    set({
      user,
      accessToken,
      refreshToken,
      status: "authenticated",
      authError: null,
      canRetryRestore: false,
    });
  },

  restoreSession: async () => {
    if (restorePromise) {
      return restorePromise;
    }

    if (get().status === "authenticated") {
      return;
    }

    const promise = (async () => {
      set({
        status: "restoring",
        authError: null,
        canRetryRestore: false,
      });

      let storedTokens: AuthTokens | null;

      try {
        storedTokens = await getStoredTokens();
      } catch {
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          status: "unauthenticated",
          authError: SERVER_ERROR_MESSAGE,
          canRetryRestore: false,
        });
        return;
      }

      if (!storedTokens) {
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          status: "unauthenticated",
          authError: null,
          canRetryRestore: false,
        });
        return;
      }

      try {
        const user = await getCurrentUser(storedTokens.accessToken);
        set({
          user,
          accessToken: storedTokens.accessToken,
          refreshToken: storedTokens.refreshToken,
          status: "authenticated",
          authError: null,
          canRetryRestore: false,
        });
        return;
      } catch (error) {
        if (!isUnauthorized(error)) {
          // 网络或服务端异常：保留 token，回到登录页并提示用户重试
          set({
            user: null,
            accessToken: null,
            refreshToken: null,
            status: "unauthenticated",
            authError: getRestoreErrorMessage(error),
            canRetryRestore: true,
          });
          return;
        }
      }

      // accessToken 失效，尝试使用 refreshToken 续期
      let refreshedTokens: AuthTokens;

      try {
        refreshedTokens = await refreshAccessToken(storedTokens.refreshToken);
      } catch (error) {
        if (isRefreshRejected(error)) {
          try {
            await clearTokens();
          } catch {
            // 清理失败也按退出登录处理
          }

          set({
            user: null,
            accessToken: null,
            refreshToken: null,
            status: "unauthenticated",
            authError: SESSION_EXPIRED_MESSAGE,
            canRetryRestore: false,
          });
        } else {
          set({
            user: null,
            accessToken: null,
            refreshToken: null,
            status: "unauthenticated",
            authError: getRestoreErrorMessage(error),
            canRetryRestore: true,
          });
        }
        return;
      }

      try {
        await saveTokens(refreshedTokens);
      } catch {
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          status: "unauthenticated",
          authError: SERVER_ERROR_MESSAGE,
          canRetryRestore: true,
        });
        return;
      }

      try {
        const user = await getCurrentUser(refreshedTokens.accessToken);
        set({
          user,
          accessToken: refreshedTokens.accessToken,
          refreshToken: refreshedTokens.refreshToken,
          status: "authenticated",
          authError: null,
          canRetryRestore: false,
        });
      } catch (error) {
        if (isUnauthorized(error)) {
          try {
            await clearTokens();
          } catch {
            // 清理失败也按退出登录处理
          }

          set({
            user: null,
            accessToken: null,
            refreshToken: null,
            status: "unauthenticated",
            authError: SESSION_EXPIRED_MESSAGE,
            canRetryRestore: false,
          });
        } else {
          set({
            user: null,
            accessToken: null,
            refreshToken: null,
            status: "unauthenticated",
            authError: getRestoreErrorMessage(error),
            canRetryRestore: true,
          });
        }
      }
    })();

    restorePromise = promise;

    try {
      await promise;
    } finally {
      if (restorePromise === promise) {
        restorePromise = null;
      }
    }
  },

  logout: async () => {
    try {
      await clearTokens();
    } finally {
      set({
        user: null,
        accessToken: null,
        refreshToken: null,
        status: "unauthenticated",
        authError: null,
        canRetryRestore: false,
      });
    }
  },
}));
