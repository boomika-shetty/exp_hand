import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Trophy, Flame, Target, BookOpen, CheckCircle2, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import confetti from 'canvas-confetti';

import { SIGNS, type Sign } from '../constants/signs';

export const Academy: React.FC = () => {
  const { mode, gloveData, xp, streak, addXP } = useApp();
  const [activeSign, setActiveSign] = useState<Sign | null>(null);
  const [accuracy, setAccuracy] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (activeSign) {
      // Simple accuracy calculation
      const diffs = activeSign.targetFingers.map((target, i) => Math.abs(target - gloveData.fingers[i]));
      const avgDiff = diffs.reduce((a, b) => a + b, 0) / 5;
      const currentAcc = Math.max(0, 100 - avgDiff);
      setAccuracy(currentAcc);

      if (currentAcc > 90 && !isSuccess) {
        setIsSuccess(true);
        addXP(10);
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
        setTimeout(() => {
          setIsSuccess(false);
          setActiveSign(null);
        }, 3000);
      }
    }
  }, [gloveData, activeSign, addXP, isSuccess]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className={cn(
            "text-3xl font-bold",
            mode === 'child' ? "text-purple-500 font-serif" : "text-neutral-900 dark:text-white"
          )}>The Academy</h2>
          <p className="text-neutral-500 dark:text-neutral-400">Master sign language through gamified practice.</p>
        </div>

        <div className="flex items-center gap-4">
          <div className="px-4 py-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-2xl flex items-center gap-2 border border-yellow-200 dark:border-yellow-800">
            <Trophy className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
            <span className="font-bold text-yellow-700 dark:text-yellow-300">{xp} XP</span>
          </div>
          <div className="px-4 py-2 bg-orange-100 dark:bg-orange-900/30 rounded-2xl flex items-center gap-2 border border-orange-200 dark:border-orange-800">
            <Flame className="w-5 h-5 text-orange-600 dark:text-orange-400" />
            <span className="font-bold text-orange-700 dark:text-orange-300">{streak} Day Streak</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Practice Area */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-neutral-900 p-8 rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-sm min-h-[400px] flex flex-col items-center justify-center">
            {activeSign ? (
              <div className="w-full max-w-md space-y-8 text-center">
                <div className="space-y-2">
                  <h3 className="text-4xl font-black dark:text-white">{activeSign.name}</h3>
                  <p className="text-neutral-500">{activeSign.description}</p>
                </div>

                <div className="grid grid-cols-5 gap-2">
                  {activeSign.targetFingers.map((target, i) => (
                    <div key={i} className="space-y-1">
                      <div className="h-20 bg-neutral-50 dark:bg-neutral-800 rounded-lg relative overflow-hidden">
                        <div 
                          className="absolute bottom-0 left-0 right-0 bg-indigo-500/20" 
                          style={{ height: `${target}%` }}
                        />
                        <motion.div 
                          animate={{ height: `${gloveData.fingers[i]}%` }}
                          className="absolute bottom-0 left-0 right-0 bg-indigo-600"
                        />
                      </div>
                      <span className="text-[10px] font-bold text-neutral-400">F{i+1}</span>
                    </div>
                  ))}
                </div>

                <div className="relative h-4 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${accuracy}%` }}
                    className={cn(
                      "h-full rounded-full transition-all duration-300",
                      accuracy > 90 ? "bg-emerald-500" : "bg-indigo-600"
                    )}
                  />
                  <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
                    Accuracy: {Math.round(accuracy)}%
                  </div>
                </div>

                {isSuccess && (
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="flex items-center justify-center gap-2 text-emerald-500 font-bold text-2xl"
                  >
                    <CheckCircle2 className="w-8 h-8" /> Perfect! +10 XP
                  </motion.div>
                )}
              </div>
            ) : (
              <div className="text-center space-y-4">
                <div className="w-20 h-20 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mx-auto">
                  <Target className="w-10 h-10 text-indigo-600 dark:text-indigo-400" />
                </div>
                <h3 className="text-xl font-bold dark:text-white">Ready to Practice?</h3>
                <p className="text-neutral-500 max-w-xs mx-auto">Select a sign from the library to start your training session.</p>
              </div>
            )}
          </div>
        </div>

        {/* Sign Library */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 px-2">
            <BookOpen className="w-5 h-5 text-neutral-400" />
            <h3 className="font-bold dark:text-white">Sign Library</h3>
          </div>
          
          <div className="space-y-3">
            {SIGNS.map((sign) => (
              <button
                key={sign.id}
                onClick={() => setActiveSign(sign)}
                className={cn(
                  "w-full p-4 rounded-2xl border text-left transition-all group",
                  activeSign?.id === sign.id 
                    ? "bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-500/20" 
                    : "bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white hover:border-indigo-500"
                )}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold">{sign.name}</span>
                  <Star className={cn("w-4 h-4", activeSign?.id === sign.id ? "text-yellow-300" : "text-neutral-300 group-hover:text-yellow-400")} />
                </div>
                <p className={cn(
                  "text-xs",
                  activeSign?.id === sign.id ? "text-indigo-100" : "text-neutral-500"
                )}>{sign.description}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
