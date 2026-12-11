export const ROTA_KEY = 'fixmyroom-on-call-rota-v1';
export const DEFAULT_ROTA = { weekdayNight: 'u-anna', weekend: 'u-peter' };

export function loadRota() {
  try {
    const saved = JSON.parse(localStorage.getItem(ROTA_KEY));
    return { ...DEFAULT_ROTA, ...(saved && typeof saved === 'object' ? saved : {}) };
  } catch {
    return { ...DEFAULT_ROTA };
  }
}

export function saveRota(rota) {
  try { localStorage.setItem(ROTA_KEY, JSON.stringify(rota)); } catch {}
}

// Prototype assumption: caretaker working hours are weekdays, 08:00–17:00.
export function isOutOfHours(value = new Date()) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return false;
  const minutes = date.getHours() * 60 + date.getMinutes();
  return date.getDay() === 0 || date.getDay() === 6 || minutes < 8 * 60 || minutes >= 17 * 60;
}

export function onCallFor(rota, value = new Date()) {
  const date = value instanceof Date ? value : new Date(value);
  return date.getDay() === 0 || date.getDay() === 6 ? rota.weekend : rota.weekdayNight;
}
