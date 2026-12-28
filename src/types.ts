import type { ImageSourcePropType } from "react-native";

/** 主题模式：浅色 / 深色 / 跟随系统 */
export type ThemeMode = "light" | "dark" | "system";

/** 最近活动的类型 */
export type ActivityType = "project" | "like" | "follow";

/** 资料页上的一个统计项 */
export interface ProfileStat {
  id: string;
  label: string;
  value: number;
}

/** 用户资料 */
export interface UserProfile {
  id: string;
  name: string;
  bio?: string;
  avatar: ImageSourcePropType;
  location?: string;
  stats: ProfileStat[];
}

/** 最近活动 */
export interface Activity {
  id: string;
  title: string;
  /** ISO 8601 时间字符串，例如 "2026-12-28T10:00:00Z" */
  createdAt: string;
  type: ActivityType;
}
