import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Settings2, CheckCircle2, ArrowRight, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export const Calibration: React.FC = () => {
  const { gloveData, calibration, setCalibration, mode } = useApp();
  const [step, setStep] = useState(0);

  const fingerNames = ['Thumb', 'Index', 'Middle', 'Ring', 'Pinky'];

  const handleCalibrateMin = () => {
    setCalibration({
      ...calibration,
      min: [...gloveData.fingers]
    });
    setStep(1);
  };

  const handleCalibrateMax = () => {
    setCalibration({
      ...calibration,
      max: [...gloveData.fingers]
    });
    setStep(2);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-bold dark:text-white">Calibration Wizard</h2>
        <p className="text-neutral-500 dark:text-neutral-400">Optimize the glove for your hand size and movement range.</p>
      </div>

      <div className="bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-sm overflow-hidden">
        {/* Progress Bar */}
        <div className="flex h-2 bg-neutral-100 dark:bg-neutral-800">
          {[0, 1, 2].map((i) => (
            <div 
              key={i} 
              className={cn(
                "flex-1 transition-all duration-500",
                step >= i ? "bg-indigo-600" : "bg-transparent"
              )} 
            />
          ))}
        </div>

        <div className="p-8">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div 
                key="step0"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                    <Settings2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold dark:text-white">Step 1: Relaxed Position</h3>
                    <p className="text-neutral-500">Keep your hand completely flat and relaxed.</p>
                  </div>
                </div>

                <div className="grid grid-cols-5 gap-4 py-8">
                  {fingerNames.map((name, i) => (
                    <div key={name} className="space-y-2 text-center">
                      <div className="h-32 bg-neutral-50 dark:bg-neutral-800 rounded-2xl relative overflow-hidden">
                        <motion.div 
                          animate={{ height: `${gloveData.fingers[i]}%` }}
                          className="absolute bottom-0 left-0 right-0 bg-indigo-500/20"
                        />
                      </div>
                      <span className="text-xs font-bold text-neutral-400">{name}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={handleCalibrateMin}
                  className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold flex items-center justify-center gap-2 transition-all"
                >
                  Set Minimum Values <ArrowRight className="w-5 h-5" />
                </button>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                    <Settings2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold dark:text-white">Step 2: Fist Position</h3>
                    <p className="text-neutral-500">Make a tight fist with all fingers closed.</p>
                  </div>
                </div>

                <div className="grid grid-cols-5 gap-4 py-8">
                  {fingerNames.map((name, i) => (
                    <div key={name} className="space-y-2 text-center">
                      <div className="h-32 bg-neutral-50 dark:bg-neutral-800 rounded-2xl relative overflow-hidden">
                        <motion.div 
                          animate={{ height: `${gloveData.fingers[i]}%` }}
                          className="absolute bottom-0 left-0 right-0 bg-indigo-500/20"
                        />
                      </div>
                      <span className="text-xs font-bold text-neutral-400">{name}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={handleCalibrateMax}
                  className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold flex items-center justify-center gap-2 transition-all"
                >
                  Set Maximum Values <ArrowRight className="w-5 h-5" />
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-10 space-y-6"
              >
                <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="w-12 h-12" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold dark:text-white">Calibration Complete!</h3>
                  <p className="text-neutral-500">Your ExpressiveHands glove is now perfectly tuned.</p>
                </div>
                <button
                  onClick={() => setStep(0)}
                  className="px-8 py-3 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded-xl font-bold hover:bg-neutral-200 transition-all"
                >
                  Recalibrate
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-2xl flex gap-3">
        <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
        <p className="text-sm text-blue-700 dark:text-blue-300">
          Calibration ensures that the translation logic accounts for your specific range of motion. We recommend recalibrating if you feel the gesture detection is becoming less accurate.
        </p>
      </div>
    </div>
  );
};
