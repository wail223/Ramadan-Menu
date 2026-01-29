import React from 'react';
import { APPETIZERS } from '../data';
import { ArrowRight, Youtube, Pizza } from 'lucide-react';

interface AppetizersListProps {
  onBack: () => void;
}

const AppetizersList: React.FC<AppetizersListProps> = ({ onBack }) => {
  return (
    <div className="animate-fade-in w-full">
      <div className="flex items-center gap-4 mb-6">
        <button 
          onClick={onBack}
          className="bg-emerald-800 p-2 rounded-full hover:bg-emerald-700 text-gold-400 transition-colors"
        >
          <ArrowRight size={24} />
        </button>
        <div className="flex items-center gap-2">
            <Pizza className="text-gold-500" />
            <h2 className="text-2xl font-kufi text-gold-400">أفكار مقبلات (مملحات)</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {APPETIZERS.map((item) => (
            <div key={item.id} className="bg-emerald-900/60 border border-emerald-700/50 p-4 rounded-xl flex justify-between items-center hover:bg-emerald-800/60 transition-colors shadow-lg">
                <div className="flex items-center gap-3">
                    <div className="bg-emerald-800 p-2 rounded-lg text-gold-400">
                        <Pizza size={20} />
                    </div>
                    <span className="font-bold text-white text-lg">{item.name}</span>
                </div>
                <a 
                    href={item.videoUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg transition-colors flex items-center gap-2 text-xs font-bold"
                >
                    <Youtube size={16} />
                    <span>الوصفة</span>
                </a>
            </div>
        ))}
      </div>
    </div>
  );
};

export default AppetizersList;