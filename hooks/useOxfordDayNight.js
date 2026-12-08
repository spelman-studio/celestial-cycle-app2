import { useEffect, useState } from 'react';

const DAY_START_HOUR = 6;
const NIGHT_START_HOUR = 18;
const UPDATE_INTERVAL_MS = 60_000;

export function isOxfordNight(date = new Date()) {
  const hour = Number(
    new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York',
      hour: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(date)
      .find((part) => part.type === 'hour').value
  );

  return hour < DAY_START_HOUR || hour >= NIGHT_START_HOUR;
}

export default function useOxfordDayNight() {
  const [isNight, setIsNight] = useState(false);

  useEffect(() => {
    const updateTheme = () => setIsNight(isOxfordNight());
    updateTheme();

    const intervalId = setInterval(updateTheme, UPDATE_INTERVAL_MS);

    return () => clearInterval(intervalId);
  }, []);

  return isNight;
}
