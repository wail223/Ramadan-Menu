import React, { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

interface CountdownProps {
  targetDate: Date;
}

const Countdown: React.FC<CountdownProps> = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState<{days: number, hours: number, minutes: number, seconds: number}>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="bg-emerald-900/80 border border-gold-500/40 rounded-xl p-4 mb-6 text-center shadow-lg animate-pulse">
      <div className="flex items-center justify-center gap-2 text-gold-400 mb-2">
        <Clock size={20} />
        <span className="font-kufi font-bold">الوقت المتبقي لرمضان 2026</span>
      </div>
      <div className="flex justify-center gap-4 text-emerald-100" dir="ltr">
        <div className="flex flex-col">
          <span className="text-2xl font-bold font-mono">{timeLeft.days}</span>
          <span className="text-xs text-emerald-400">أيام</span>
        </div>
        <div className="text-2xl font-bold">:</div>
        <div className="flex flex-col">
          <span className="text-2xl font-bold font-mono">{String(timeLeft.hours).padStart(2, '0')}</span>
          <span className="text-xs text-emerald-400">ساعات</span>
        </div>
        <div className="text-2xl font-bold">:</div>
        <div className="flex flex-col">
          <span className="text-2xl font-bold font-mono">{String(timeLeft.minutes).padStart(2, '0')}</span>
          <span className="text-xs text-emerald-400">دقائق</span>
        </div>
        <div className="text-2xl font-bold">:</div>
        <div className="flex flex-col">
          <span className="text-2xl font-bold font-mono">{String(timeLeft.seconds).padStart(2, '0')}</span>
          <span className="text-xs text-emerald-400">ثواني</span>
        </div>
      </div>
    </div>
  );
};

export default Countdown;