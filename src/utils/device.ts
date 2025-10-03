import { v4 as uuidv4 } from 'uuid';

export function getDeviceId(): string {
  const STORAGE_KEY = "device-id";
  let deviceId = localStorage.getItem(STORAGE_KEY);
  if (!deviceId) {
    deviceId = uuidv4();
    localStorage.setItem(STORAGE_KEY, deviceId);
  }
  return deviceId;
}

export function getLangDevice(): string {
  const STORAGE_KEY = "lang-id";
  let langId = localStorage.getItem(STORAGE_KEY);
  if (!langId) {
    langId = 'ID';
    localStorage.setItem(STORAGE_KEY, langId);
  }
  return langId;
}