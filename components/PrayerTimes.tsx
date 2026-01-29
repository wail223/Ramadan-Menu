import React from 'react';
import { PrayerDay } from '../types';
import { Sunrise, Sunset, Moon, Sun, Clock } from 'lucide-react';

interface PrayerTimesProps {
  data: PrayerDay;
}

const PrayerTimes: React.FC<PrayerTimesProps> = ({ data }) => {
  return (
    <div className="bg-emerald-800/50 rounded-2xl p-6 shadow-xl border border-emerald-700/50 backdrop-blur-sm relative overflow-hidden group">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/10 rounded-full blur-2xl -mr-16 -mt-16 pointer-events-none"></div>

      <div className="flex justify-between items-center mb-6 border-b border-emerald-600/30 pb-4">
        <div>
          <h2 className="text-2xl font-kufi text-gold-400">اليوم {data.dayRamadan} من رمضان</h2>
          <p className="text-emerald-200 text-sm font-sans mt-1">{data.dateGregorian} م</p>
        </div>
        <div className="text-4xl animate-pulse">🌙</div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-center font-sans">
        {/* Fajr - Highlighted */}
        <div className="bg-emerald-900/80 p-4 rounded-xl border border-gold-500/50 shadow-[0_0_15px_rgba(245,158,11,0.2)] transform hover:scale-105 transition-all duration-300">
          <div className="flex justify-center mb-2 text-gold-400">
             <Moon size={24} />
          </div>
          <div className="text-sm text-emerald-200 mb-1 font-bold">الفجر (الإمساك)</div>
          <div className="text-2xl font-bold text-white">{data.fajr}</div>
        </div>

        <div className="bg-emerald-800/40 p-3 rounded-lg border border-emerald-700/30">
           <div className="flex justify-center mb-2 text-emerald-300">
             <Sunrise size={20} />
          </div>
          <div className="text-xs text-emerald-300 mb-1">الشروق</div>
          <div className="text-xl">{data.shuruq}</div>
        </div>

        <div className="bg-emerald-800/40 p-3 rounded-lg border border-emerald-700/30">
          <div className="flex justify-center mb-2 text-emerald-300">
             <Sun size={20} />
          </div>
          <div className="text-xs text-emerald-300 mb-1">الظهر</div>
          <div className="text-xl">{data.dhuhr}</div>
        </div>

        <div className="bg-emerald-800/40 p-3 rounded-lg border border-emerald-700/30">
          <div className="flex justify-center mb-2 text-emerald-300">
             <Sun size={20} className="opacity-75" />
          </div>
          <div className="text-xs text-emerald-300 mb-1">العصر</div>
          <div className="text-xl">{data.asr}</div>
        </div>

        {/* Maghrib - Highlighted */}
        <div className="bg-gold-600 p-4 rounded-xl border border-gold-400 shadow-lg transform hover:scale-105 transition-all duration-300 text-emerald-950">
          <div className="flex justify-center mb-2 text-emerald-900">
             <Sunset size={24} />
          </div>
          <div className="text-sm text-emerald-900 font-bold mb-1">المغرب (الإفطار)</div>
          <div className="text-2xl font-black">{data.maghrib}</div>
        </div>

        <div className="bg-emerald-800/40 p-3 rounded-lg border border-emerald-700/30">
          <div className="flex justify-center mb-2 text-emerald-300">
             <Clock size={20} />
          </div>
          <div className="text-xs text-emerald-300 mb-1">العشاء</div>
          <div className="text-xl">{data.isha}</div>
        </div>
      </div>
    </div>
  );
};

export default PrayerTimes;