import { useState, useEffect, useRef } from 'react';
import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';
import 'dayjs/locale/es';

dayjs.locale('es');
dayjs.extend(duration);

const useCountdown = (createdAt: string) => {
  const [time, setTime] = useState('0 seg');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!createdAt) return;

    let event: dayjs.Dayjs;
    if (createdAt.includes(':') && createdAt.length <= 8) {
      event = dayjs()
        .startOf('day')
        .add(dayjs(createdAt, 'HH:mm:ss').diff(dayjs().startOf('day')));
    } else {
      event = dayjs(createdAt);
    }

    const updateCountdown = () => {
      const now = dayjs();
      const diff = dayjs.duration(event.diff(now));

      if (diff.asMilliseconds() <= 0) {
        setTime('0 seg');
        clearInterval(timerRef.current!);
      } else {
        const hours = diff.hours();
        const minutes = diff.minutes();
        const seconds = diff.seconds();

        let formattedTime = [];

        if (hours > 0) formattedTime.push(`${hours} hr`);
        if (minutes > 0 || hours > 0) formattedTime.push(`${minutes} min`);
        formattedTime.push(`${seconds} seg`);

        setTime(formattedTime.join(' '));
      }
    };

    updateCountdown();
    timerRef.current = window.setInterval(updateCountdown, 1000);

    return () => clearInterval(timerRef.current!);
  }, [createdAt]);

  return time;
};

export default useCountdown;
