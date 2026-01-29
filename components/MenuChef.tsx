import React from 'react';
import { Dish } from '../types';
import { ChefHat, Youtube, Info, RefreshCw } from 'lucide-react';

interface MenuChefProps {
  dish: Dish;
  onSwapDish: () => void;
}

const MenuChef: React.FC<MenuChefProps> = ({ dish, onSwapDish }) => {
  return (
    <div className="bg-emerald-900/40 rounded-2xl p-6 border border-emerald-700/50 mt-6 relative overflow-hidden">
        {/* Background texture */}
       <div className="absolute inset-0 opacity-5" style={{backgroundImage: 'radial-gradient(circle at 2px 2px, #fbbf24 1px, transparent 0)', backgroundSize: '20px 20px'}}></div>

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-gold-500 p-2 rounded-lg text-emerald-950">
            <ChefHat size={28} />
          </div>
          <h2 className="text-2xl font-kufi text-gold-400">القائمة المحددة اليوم</h2>
        </div>

        <div className="text-emerald-200 text-sm mb-6 bg-emerald-950/50 p-3 rounded-lg border border-emerald-800 flex items-start gap-2">
            <Info size={16} className="mt-1 flex-shrink-0 text-gold-400"/>
            <p>
                البوراك، الشوربة، اللحم الحلو، والخبز دائماً في الموعد. 
                هذا هو الطبق الرئيسي المختار لهذا اليوم:
            </p>
        </div>

        <div className="animate-fade-in-up">
          <div className="bg-emerald-800/60 p-6 rounded-xl border border-gold-500/30 text-center relative">
              <div className="absolute top-0 right-0 -mt-3 -mr-3 bg-gold-500 text-emerald-950 text-xs font-bold px-3 py-1 rounded-full shadow-md">
                طبق اليوم
              </div>

            <h3 className="text-3xl font-kufi text-white mb-2 pt-2">
              {dish.name}
            </h3>

            <div className="mt-4 flex flex-col items-center gap-3">
              {dish.isMastered ? (
                <div className="text-emerald-300 bg-emerald-900/50 px-4 py-2 rounded-full text-sm border border-emerald-700">
                  ✅ وصفة متقنة من طرف العائلة
                </div>
              ) : (
                <div className="w-full">
                    <p className="text-gold-200 text-sm mb-3">
                      ⚠️ وصفة للتغيير (جديدة):
                    </p>
                  <a 
                    href={dish.videoUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg shadow-md transition-colors w-full justify-center md:w-auto"
                  >
                    <Youtube size={20} />
                    <span>شاهد الوصفة (Oum Walid / Samira TV)</span>
                  </a>
                </div>
              )}
            </div>

            <div className="mt-6 pt-6 border-t border-emerald-700/50">
              <p className="text-gold-400 font-kufi text-xl">
                  ✨ صحة فطوركم عائلة عليوات ✨
              </p>
            </div>

            <button 
                onClick={onSwapDish}
                className="mt-6 text-emerald-400 text-sm hover:text-white flex items-center gap-1 mx-auto transition-colors group"
            >
                <RefreshCw size={14} className="group-hover:rotate-180 transition-transform duration-500" />
                <span>تغيير الطبق (اقتراح جديد)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuChef;