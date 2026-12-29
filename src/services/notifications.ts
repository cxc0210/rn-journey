import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

const CHANNEL_ID = "rn-journey-notifications";
const TEST_NOTIFICATION_ID = "rn-journey-test-notification";

export function configureNotificationHandler() {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: false,
      shouldSetBadge: false,
    }),
  });
}

export async function getNotificationPermissions() {
  return Notifications.getPermissionsAsync();
}

export async function ensureNotificationPermission() {
  const current = await Notifications.getPermissionsAsync();

  if (current.granted || !current.canAskAgain) {
    return current;
  }

  return Notifications.requestPermissionsAsync();
}

async function ensureAndroidNotificationChannel() {
  if (Platform.OS !== "android") {
    return;
  }

  await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
    name: "rn-journey 通知",
    importance: Notifications.AndroidImportance.HIGH,
    vibrationPattern: [0, 250, 250, 250],
  });
}

export interface TestNotificationResult {
  scheduled: boolean;
  canAskAgain: boolean;
}

export async function sendTestNotification(): Promise<TestNotificationResult> {
  const permissions = await ensureNotificationPermission();

  if (!permissions.granted) {
    return {
      scheduled: false,
      canAskAgain: permissions.canAskAgain,
    };
  }

  await ensureAndroidNotificationChannel();
  await Notifications.cancelScheduledNotificationAsync(TEST_NOTIFICATION_ID).catch(
    () => {},
  );

  await Notifications.scheduleNotificationAsync({
    identifier: TEST_NOTIFICATION_ID,
    content: {
      title: "rn-journey 通知测试",
      body: "本地通知已生效，权限、调度和展示都正常。",
      data: { type: "test" },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 3,
      repeats: false,
      channelId: CHANNEL_ID,
    },
  });

  return {
    scheduled: true,
    canAskAgain: true,
  };
}

export async function cancelAllScheduledNotifications() {
  await Notifications.cancelAllScheduledNotificationsAsync();
}
