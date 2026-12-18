import { BUSINESS_INFO } from '../data/business';

const WEEKDAY_MAP = {
  Sunday: 0,
  Monday: 1,
  Tuesday: 2,
  Wednesday: 3,
  Thursday: 4,
  Friday: 5,
  Saturday: 6,
};

/**
 * Dynamically computes the store's Open/Closed status and current day
 * in the configured Asia/Kolkata timezone.
 */
export function getStoreLiveStatus(referenceDate = new Date()) {
  const { timezone, openHour, openMinute, closeHour, closeMinute } = BUSINESS_INFO.hours;

  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    weekday: 'long',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  });

  const parts = formatter.formatToParts(referenceDate);
  const partMap = {};
  for (const part of parts) {
    partMap[part.type] = part.value;
  }

  const weekdayName = partMap.weekday || 'Monday';
  const currentDayIndex = WEEKDAY_MAP[weekdayName] ?? 1;
  let hour = parseInt(partMap.hour, 10);
  if (hour === 24) hour = 0;
  const minute = parseInt(partMap.minute, 10) || 0;

  const currentMinutes = hour * 60 + minute;
  const openMinutes = openHour * 60 + openMinute;
  const closeMinutes = closeHour * 60 + closeMinute;

  const isOpen = currentMinutes >= openMinutes && currentMinutes < closeMinutes;

  const formattedTime = new Intl.DateTimeFormat('en-IN', {
    timeZone: timezone,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(referenceDate);

  return {
    isOpen,
    statusLabel: isOpen ? 'Open Now' : 'Closed',
    weekdayName,
    currentDayIndex,
    istTimeString: formattedTime,
    nextActionText: isOpen
      ? 'Open today until 11:00 PM IST'
      : currentMinutes < openMinutes
        ? 'Opens today at 9:00 AM IST'
        : 'Opens tomorrow at 9:00 AM IST',
  };
}
