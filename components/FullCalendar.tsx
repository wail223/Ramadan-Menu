import React from 'react';
import { FULL_RAMADAN_PLAN } from '../data';
import { ArrowRight, Youtube } from 'lucide-react';

interface FullCalendarProps {
  onBack: () => void;
}

const FullCalendar: React.FC<FullCalendarProps> = ({ onBack }) => {
  return (
    <div className="animate-fade-in w-full">
      <div className="flex items-center gap-4 mb-6">
        <button 
          onClick={onBack}
          className="bg-emerald-800 p-2 rounded-full hover:bg-emerald-700 text-gold-400 transition-colors"
        >
          <ArrowRight size={24} />
        </button>
        <h2 className="text-2xl font-kufi text-gold-400">جدول رمضان الكامل</h2>
      </div>

      <div className="overflow-x-auto rounded-xl border border-emerald-800 shadow-xl">
        <table className="w-full text-right bg-emerald-900/50">
          <thead className="bg-emerald-950 text-emerald-200 font-kufi text-sm">
            <tr>
              <th className="p-4 whitespace-nowrap">اليوم</th>
              <th className="p-4 whitespace-nowrap">التاريخ</th>
              <th className="p-4 whitespace-nowrap text-gold-500">الفجر</th>
              <th className="p-4 whitespace-nowrap text-gold-500">المغرب</th>
              <th className="p-4 whitespace-nowrap">الطبق الرئيسي</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-emerald-800/50">
            {FULL_RAMADAN_PLAN.map((day, idx) => (
              <tr key={idx} className="hover:bg-emerald-800/30 transition-colors text-sm">
                <td className="p-4 font-bold text-emerald-100">{day.prayer.dayRamadan}</td>
                <td className="p-4 text-emerald-300 font-mono text-xs">{day.prayer.dateGregorian}</td>
                <td className="p-4 text-white font-bold">{day.prayer.fajr}</td>
                <td className="p-4 text-white font-bold">{day.prayer.maghrib}</td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <span className={`${day.dish.isMastered ? 'text-emerald-200' : 'text-gold-300'}`}>
                      {day.dish.name}
                    </span>
                    {!day.dish.isMastered && (
                       <a href={day.dish.videoUrl} target="_blank" rel="noopener" className="text-red-500 hover:text-red-400">
                         <Youtube size={16} />
                       </a>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FullCalendar;