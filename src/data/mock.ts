import type { Activity, UserProfile } from "@/types";

export const user: UserProfile = {
  id: "u_001",
  name: "Andre",
  bio: "正在学习 React Native，目标拿到第一份 RN 工作。",
  avatar: require("../../assets/images/icon.png"),
  stats: [
    { id: "projects", label: "项目", value: 3 },
    { id: "followers", label: "关注者", value: 12 },
    { id: "likes", label: "获赞", value: 48 },
  ],
};

export const activities: Activity[] = [
  {
    id: "a_001",
    title: "创建了第一个 React Native 项目",
    createdAt: "2026-12-28T09:30:00+08:00",
    type: "project",
  },
  {
    id: "a_002",
    title: "关注了 Expo 官方账号",
    createdAt: "2026-12-27T18:20:00+08:00",
    type: "follow",
  },
  {
    id: "a_003",
    title: "赞了《React Native 新架构入门》",
    createdAt: "2026-12-26T12:10:00+08:00",
    type: "like",
  },
  {
    id: "a_004",
    title: "完成了 Day 1 学习任务",
    createdAt: "2026-12-25T21:00:00+08:00",
    type: "project",
  },
  {
    id: "a_005",
    title: "关注了 React Native 官方文档",
    createdAt: "2026-12-24T08:45:00+08:00",
    type: "follow",
  },
];

export function getActivityById(id: string) {
  return activities.find((activity) => activity.id === id);
}

export function getNextActivityById(id: string) {
  const index = activities.findIndex((activity) => activity.id === id);

  if (index === -1) {
    return undefined;
  }

  return activities[(index + 1) % activities.length];
}
