import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import type { LocalNotificationSchema } from '@capacitor/local-notifications';
import type { Data, Faaliyet } from './types';
import { dateKey, expandEvents, today } from './utils';

const CHANNEL_ID = 'hizmet-takvimi-reminders';
const SCHEDULE_DAYS = 365;

export const isAndroidApp = () => Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android';

export async function requestAndroidReminderPermissions() {
  if (!isAndroidApp()) return { notifications: 'denied', exact: 'denied' };

  let permission = await LocalNotifications.checkPermissions();
  if (permission.display !== 'granted') permission = await LocalNotifications.requestPermissions();
  if (permission.display !== 'granted') return { notifications: permission.display, exact: 'denied' };

  let exact = await LocalNotifications.checkExactNotificationSetting();
  if (exact.exact_alarm !== 'granted') {
    await LocalNotifications.changeExactNotificationSetting();
    exact = await LocalNotifications.checkExactNotificationSetting();
  }
  return { notifications: permission.display, exact: exact.exact_alarm };
}

function dateAfterDays(days: number) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return dateKey(date);
}

function notificationId(event: Faaliyet) {
  const source = `${event.id}:${event.tarih}`;
  let hash = 2166136261;
  for (let i = 0; i < source.length; i += 1) hash = Math.imul(hash ^ source.charCodeAt(i), 16777619);
  return ((hash >>> 0) & 0x7fffffff) || 1;
}

function getReminderDate(event: Faaliyet) {
  if (!event.hatirlatma || event.hatirlatmaYok) return null;
  const start = new Date(`${event.tarih}T${event.baslangic}:00`);
  if (Number.isNaN(start.getTime())) return null;

  if (event.hatirlatma.tur === 'ozel' && event.hatirlatma.saat) {
    const trigger = new Date(`${event.tarih}T${event.hatirlatma.saat}:00`);
    if (trigger >= start) trigger.setDate(trigger.getDate() - 1);
    return trigger;
  }

  const minutes = event.hatirlatma.dakikaOnce || (event.hatirlatma.tur === 'gunOnce' ? 1440 : 60);
  return new Date(start.getTime() - minutes * 60_000);
}

export async function scheduleAndroidReminders(data: Data) {
  if (!isAndroidApp()) return;
  const permission = await LocalNotifications.checkPermissions();
  if (permission.display !== 'granted') return;

  const pending = await LocalNotifications.getPending();
  if (pending.notifications.length) {
    await LocalNotifications.cancel({ notifications: pending.notifications.map(({ id }) => ({ id })) });
  }

  const exact = (await LocalNotifications.checkExactNotificationSetting()).exact_alarm === 'granted';
  await LocalNotifications.createChannel({
    id: CHANNEL_ID,
    name: 'Hizmet Takvimi hatırlatmaları',
    description: 'Faaliyet başlangıç hatırlatmaları',
    importance: 5,
    sound: 'default',
    vibration: true,
  });

  const now = Date.now();
  const occurrences = expandEvents(data.faaliyetler, today(), dateAfterDays(SCHEDULE_DAYS));
  const unique = new Map<number, LocalNotificationSchema>();

  for (const event of occurrences) {
    if (event.durum !== 'planlandi') continue;
    const at = getReminderDate(event);
    if (!at || at.getTime() <= now) continue;
    const id = notificationId(event);
    unique.set(id, {
      id,
      title: event.baslik,
      body: `${event.baslangic}${event.yer ? ` · ${event.yer}` : ''}`,
      channelId: CHANNEL_ID,
      schedule: { at, allowWhileIdle: true },
      isExactNotification: exact,
    });
  }

  const notifications = [...unique.values()];
  for (let index = 0; index < notifications.length; index += 100) {
    await LocalNotifications.schedule({ notifications: notifications.slice(index, index + 100) });
  }
}
