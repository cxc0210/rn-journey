import AsyncStorage from "@react-native-async-storage/async-storage";
import { Directory, File, Paths } from "expo-file-system";

const STORAGE_KEY = "profile.avatarUri";
const AVATAR_DIRECTORY = "avatars";

function getAvatarDirectory(): Directory {
  const directory = new Directory(Paths.document, AVATAR_DIRECTORY);

  if (!directory.exists) {
    directory.create({ intermediates: true, idempotent: true });
  }

  return directory;
}

function removeFileQuietly(uri: string | null): void {
  if (!uri) {
    return;
  }

  try {
    const file = new File(uri);

    if (file.exists) {
      file.delete();
    }
  } catch {
    // 文件已不存在时忽略清理错误
  }
}

export async function saveAvatar(sourceUri: string): Promise<string> {
  const previousUri = await AsyncStorage.getItem(STORAGE_KEY);
  const source = new File(sourceUri);
  const directory = getAvatarDirectory();
  const extension = source.extension || ".jpg";
  const destination = new File(
    directory,
    `avatar-${Date.now()}${extension}`,
  );

  await source.copy(destination, { overwrite: true });
  await AsyncStorage.setItem(STORAGE_KEY, destination.uri);

  if (previousUri && previousUri !== destination.uri) {
    removeFileQuietly(previousUri);
  }

  return destination.uri;
}

export async function loadAvatarUri(): Promise<string | null> {
  const uri = await AsyncStorage.getItem(STORAGE_KEY);

  if (!uri) {
    return null;
  }

  const file = new File(uri);

  if (!file.exists) {
    await AsyncStorage.removeItem(STORAGE_KEY);
    return null;
  }

  return uri;
}

export async function clearAvatar(): Promise<void> {
  const uri = await AsyncStorage.getItem(STORAGE_KEY);
  removeFileQuietly(uri);
  await AsyncStorage.removeItem(STORAGE_KEY);
}
