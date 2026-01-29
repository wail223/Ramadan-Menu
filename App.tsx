import React, { useState, useEffect } from 'react';
import { getDayPlan, FULL_RAMADAN_PLAN, NEW_DISHES } from './data';
import { Dish } from './types';
import PrayerTimes from './components/PrayerTimes';
import MenuChef from './components/MenuChef';
import Countdown from './components/Countdown';
import FullCalendar from './components/FullCalendar';
import AppetizersList from './components/AppetizersList';
import { ChevronLeft, ChevronRight, Calendar, Pizza } from 'lucide-react';

const App: React.FC = () => {
  const [currentDayIndex, setCurrentDayIndex] = useState(0);
  const [view, setView] = useState<'daily' | 'calendar' | 'appetizers'>('daily');
  const [isRamadanStarted, setIsRamadanStarted] = useState(false);
  const [menuOverrides, setMenuOverrides] = useState<{[key: number]: Dish}>({});

  // RAMADAN 2026 Start Date: Feb 19, 2026
  const RAMADAN_START = new Date("2026-02-19T00:00:00");

  useEffect(() => {
    const today = new Date();
    // Normalize today to ignore time part for date comparison
    today.setHours(0, 0, 0, 0);
    
    // Normalize ramadan start
    const start = new Date(RAMADAN_START);
    start.setHours(0, 0, 0, 0);

    if (today < start) {
      // Before Ramadan
      setIsRamadanStarted(false);
      setCurrentDayIndex(0); // Show Day 1 preview
    } else {
      // During or after Ramadan start
      setIsRamadanStarted(true);
      
      const diffTime = Math.abs(today.getTime() - start.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
      
      if (diffDays < FULL_RAMADAN_PLAN.length) {
        setCurrentDayIndex(diffDays);
      } else {
        // After Ramadan, just show last day
        setCurrentDayIndex(FULL_RAMADAN_PLAN.length - 1);
      }
    }
  }, []);

  const basePlan = getDayPlan(currentDayIndex);
  
  // Use overridden dish if available, otherwise default
  const activeDish = menuOverrides[currentDayIndex] || basePlan.dish;
  
  const currentPlan = {
    ...basePlan,
    dish: activeDish
  };

  const handleNextDay = () => {
    if (currentDayIndex < FULL_RAMADAN_PLAN.length - 1) {
      setCurrentDayIndex(prev => prev + 1);
    }
  };

  const handlePrevDay = () => {
    if (currentDayIndex > 0) {
      setCurrentDayIndex(prev => prev - 1);
    }
  };

  const handleSwapDish = () => {
    // Logic: Pick a random dish from NEW_DISHES that isn't the current one
    const availableDishes = NEW_DISHES.filter(d => d.id !== activeDish.id);
    
    if (availableDishes.length > 0) {
      const randomIndex = Math.floor(Math.random() * availableDishes.length);
      const newDish = availableDishes[randomIndex];
      
      setMenuOverrides(prev => ({
        ...prev,
        [currentDayIndex]: newDish
      }));
    }
  };

  return (
    <div className="min-h-screen bg-emerald-950 font-sans p-4 md:p-8 flex flex-col items-center">
      <div className="max-w-md w-full">
        
        {/* Header */}
        <header className="text-center mb-6">
          <div className="inline-block relative">
             <h1 className="text-4xl md:text-5xl font-kufi text-gold-500 mb-2 drop-shadow-lg cursor-pointer hover:scale-105 transition-transform" onClick={() => setView('daily')}>
              رمضان 2026
             </h1>
             <div className="h-1 w-24 bg-gold-600 mx-auto rounded-full"></div>
          </div>
          <p className="text-emerald-200 mt-2 font-light">المساعد الشخصي لعائلة عليوات</p>
        </header>

        {!isRamadanStarted && view === 'daily' && (
          <Countdown targetDate={RAMADAN_START} />
        )}

        {view === 'calendar' ? (
          <FullCalendar onBack={() => setView('daily')} />
        ) : view === 'appetizers' ? (
          <AppetizersList onBack={() => setView('daily')} />
        ) : (
          <>
             {/* Navigation Controls */}
            <div className="flex gap-2 mb-6">
              <div className="flex-1 flex justify-between items-center bg-emerald-900/30 p-2 rounded-full border border-emerald-800">
                <button 
                  onClick={handlePrevDay} 
                  disabled={currentDayIndex === 0}
                  className="p-2 rounded-full hover:bg-emerald-800 disabled:opacity-30 disabled:cursor-not-allowed text-gold-400 transition-colors"
                >
                  <ChevronRight size={24} />
                </button>
                
                <div className="text-center">
                  <span className="font-kufi text-lg text-emerald-100 block leading-none">
                    {`اليوم ${currentPlan.prayer.dayRamadan}`}
                  </span>
                  {!isRamadanStarted && currentDayIndex === 0 && (
                    <span className="text-[10px] text-gold-500 bg-gold-500/10 px-2 rounded-full">معاينة</span>
                  )}
                </div>

                <button 
                  onClick={handleNextDay} 
                  disabled={currentDayIndex === FULL_RAMADAN_PLAN.length - 1}
                  className="p-2 rounded-full hover:bg-emerald-800 disabled:opacity-30 disabled:cursor-not-allowed text-gold-400 transition-colors"
                >
                  <ChevronLeft size={24} />
                </button>
              </div>
            </div>

            {/* Extra Tools Buttons */}
            <div className="flex gap-3 mb-6 justify-center">
                <button 
                    onClick={() => setView('calendar')}
                    className="flex items-center gap-2 bg-emerald-800 border border-emerald-700 py-2 px-4 rounded-full text-gold-400 hover:bg-emerald-700 transition-colors shadow-lg text-sm font-bold"
                >
                    <Calendar size={18} />
                    <span>الرزنامة الكاملة</span>
                </button>
                <button 
                    onClick={() => setView('appetizers')}
                    className="flex items-center gap-2 bg-emerald-800 border border-emerald-700 py-2 px-4 rounded-full text-gold-400 hover:bg-emerald-700 transition-colors shadow-lg text-sm font-bold"
                >
                    <Pizza size={18} />
                    <span>أفكار مملحات</span>
                </button>
            </div>

            {/* Main Content */}
            <main className="space-y-6 animate-fade-in-up">
              <PrayerTimes data={currentPlan.prayer} />
              <MenuChef dish={currentPlan.dish} onSwapDish={handleSwapDish} />
            </main>
          </>
        )}

        <footer className="mt-12 text-center text-emerald-700 text-sm pb-4">
          <p>تم التصميم خصيصاً لعائلة عليوات 🕌</p>
          <p className="text-xs mt-1 opacity-70">رمضان 1447 هـ - 2026 م</p>
        </footer>

      </div>
    </div>
  );
};

export default App;