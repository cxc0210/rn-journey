import { useColorScheme } from "react-native";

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

export interface AppTheme {
  isDark: boolean;
  colors: ThemeColors;
  statusBarStyle: "light" | "dark";
}

export function useAppTheme(): AppTheme {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  return {
    isDark,
    colors: isDark ? darkColors : lightColors,
    statusBarStyle: isDark ? "light" : "dark",
  };
}
