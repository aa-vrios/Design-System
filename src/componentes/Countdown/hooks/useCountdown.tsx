import { useState, useEffect, useRef } from 'react';
import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';
import 'dayjs/locale/es';

dayjs.locale('es');
dayjs.extend(duration);

const useCountdown = (targetTime: string, onComplete?: () => void) => {
  const [time, setTime] = useState('0 seg');
  const timerRef = useRef<number | null>(null);
  const calledRef = useRef(false);

  useEffect(() => {
    if (!targetTime) return;

    let event: dayjs.Dayjs;
    if (targetTime.includes(':') && targetTime.length <= 8) {
      event = dayjs()
        .startOf('day')
        .add(dayjs(targetTime, 'HH:mm:ss').diff(dayjs().startOf('day')));
    } else {
      event = dayjs(targetTime);
    }

    const updateCountdown = () => {
      const now = dayjs();
      const diff = dayjs.duration(event.diff(now));

      if (diff.asMilliseconds() <= 0) {
        setTime('0 seg');
        clearInterval(timerRef.current!);
        if (onComplete && !calledRef.current) {
          onComplete();
          calledRef.current = true;
        }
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
  }, [targetTime, onComplete]);

  return time;
};

export default useCountdown;
