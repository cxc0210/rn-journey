import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { Appearance, useColorScheme } from "react-native";

import type { ThemeMode } from "@/types";

const STORAGE_KEY = "theme-mode";

export interface ThemeColors {
  background: string;
  surface: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  border: string;
  primary: string;
  textOnPrimary: string;
  danger: string;
  switchTrackOff: string;
  switchTrackOn: string;
  switchThumb: string;
  avatarBorder: string;
  avatarBackground: string;
  iconSurface: string;
  inputBackground: string;
  inputBorder: string;
  secondaryButtonBackground: string;
  secondaryButtonBorder: string;
  secondaryButtonText: string;
  secondaryButtonPressed: string;
}

export const lightColors: ThemeColors = {
  background: "#F6F7FB",
  surface: "#FFFFFF",
  textPrimary: "#111827",
  textSecondary: "#6B7280",
  textMuted: "#9CA3AF",
  border: "#E5E7EB",
  primary: "#2563EB",
  textOnPrimary: "#FFFFFF",
  danger: "#DC2626",
  switchTrackOff: "#D1D5DB",
  switchTrackOn: "#93C5FD",
  switchThumb: "#FFFFFF",
  avatarBorder: "#FFFFFF",
  avatarBackground: "#E5E7EB",
  iconSurface: "#EFF6FF",
  inputBackground: "#FFFFFF",
  inputBorder: "#CBD5E1",
  secondaryButtonBackground: "#FFFFFF",
  secondaryButtonBorder: "#D1D5DB",
  secondaryButtonText: "#374151",
  secondaryButtonPressed: "#F3F4F6",
};

export const darkColors: ThemeColors = {
  background: "#0B1120",
  surface: "#1E293B",
  textPrimary: "#F8FAFC",
  textSecondary: "#CBD5E1",
  textMuted: "#94A3B8",
  border: "#334155",
  primary: "#2563EB",
  textOnPrimary: "#FFFFFF",
  danger: "#F87171",
  switchTrackOff: "#475569",
  switchTrackOn: "#60A5FA",
  switchThumb: "#FFFFFF",
  avatarBorder: "#334155",
  avatarBackground: "#334155",
  iconSurface: "#1E3A8A",
  inputBackground: "#0F172A",
  inputBorder: "#475569",
  secondaryButtonBackground: "#1E293B",
  secondaryButtonBorder: "#475569",
  secondaryButtonText: "#E2E8F0",
  secondaryButtonPressed: "#334155",
};

interface AppThemeValue {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  isReady: boolean;
  isDark: boolean;
  colors: ThemeColors;
  statusBarStyle: "light" | "dark";
}

const ThemeContext = createContext<AppThemeValue | null>(null);

function isThemeMode(value: string | null): value is ThemeMode {
  return value === "system" || value === "light" || value === "dark";
}

export function AppThemeProvider({ children }: { children: ReactNode }) {
  const systemScheme = useColorScheme();
  const [mode, setModeState] = useState<ThemeMode>("system");
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadThemeMode() {
      try {
        const storedMode = await AsyncStorage.getItem(STORAGE_KEY);
        if (!cancelled && isThemeMode(storedMode)) {
          setModeState(storedMode);
        }
      } catch (error) {
        console.warn("读取主题设置失败", error);
      } finally {
        if (!cancelled) {
          setIsReady(true);
        }
      }
    }

    void loadThemeMode();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!isReady) {
      return;
    }

    Appearance.setColorScheme(mode === "system" ? "auto" : mode);
  }, [isReady, mode]);

  const handleModeChange = useCallback((nextMode: ThemeMode) => {
    setModeState(nextMode);
    void AsyncStorage.setItem(STORAGE_KEY, nextMode).catch((error) => {
      console.warn("保存主题设置失败", error);
    });
  }, []);

  const isDark =
    mode === "dark" || (mode === "system" && systemScheme === "dark");

  const value = useMemo<AppThemeValue>(
    () => ({
      mode,
      setMode: handleModeChange,
      isReady,
      isDark,
      colors: isDark ? darkColors : lightColors,
      statusBarStyle: isDark ? "light" : "dark",
    }),
    [mode, handleModeChange, isReady, isDark],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useAppTheme(): AppThemeValue {
  const theme = useContext(ThemeContext);

  if (!theme) {
    throw new Error("useAppTheme 必须在 AppThemeProvider 内使用");
  }

  return theme;
}
