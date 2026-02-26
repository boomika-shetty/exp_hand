import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShieldAlert, MapPin, Volume2, BellRing } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export const SOS: React.FC = () => {
  const { mode } = useApp();
  const [isTriggered, setIsTriggered] = useState(false);
  const [logs, setLogs] = useState<{ time: string; msg: string }[]>([]);

  const triggerSOS = () => {
    setIsTriggered(true);
    const time = new Date().toLocaleTimeString();
    setLogs(prev => [{ time, msg: "Emergency Alert Broadcasted" }, { time, msg: "GPS Coordinates: 37.7749° N, 122.4194° W" }, ...prev]);
    
    // Play alarm sound (simulated)
    const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
    audio.play().catch(e => console.log("Audio play blocked"));

    setTimeout(() => {
      setIsTriggered(false);
    }, 5000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold dark:text-white">Emergency SOS</h2>
          <p className="text-neutral-500 dark:text-neutral-400">Instant alerts for critical situations.</p>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center py-20 bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-sm overflow-hidden relative">
        <AnimatePresence>
          {isTriggered && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 0.5 }}
              className="absolute inset-0 bg-red-500/20 z-0"
            />
          )}
        </AnimatePresence>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={triggerSOS}
          className={cn(
            "relative z-10 w-64 h-64 rounded-full flex flex-col items-center justify-center gap-4 transition-all shadow-2xl",
            isTriggered 
              ? "bg-red-600 shadow-red-500/50 scale-110" 
              : "bg-red-500 shadow-red-500/30 hover:bg-red-600"
          )}
        >
          <ShieldAlert className="w-20 h-20 text-white" />
          <span className="text-2xl font-black text-white tracking-widest">SOS</span>
        </motion.button>

        <p className="mt-10 text-neutral-500 dark:text-neutral-400 font-medium z-10">
          {isTriggered ? "ALERT ACTIVE - SENDING LOCATION..." : "Hold for 2 seconds to trigger"}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400">
            <MapPin className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-neutral-400 uppercase">GPS Status</p>
            <p className="font-bold dark:text-white">Active & Precise</p>
          </div>
        </div>
        
        <div className="p-6 bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 flex items-center gap-4">
          <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center text-orange-600 dark:text-orange-400">
            <Volume2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-neutral-400 uppercase">Alarm Volume</p>
            <p className="font-bold dark:text-white">Maximum (100%)</p>
          </div>
        </div>

        <div className="p-6 bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl flex items-center justify-center text-emerald-600 dark:text-emerald-400">
            <BellRing className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-neutral-400 uppercase">Contacts</p>
            <p className="font-bold dark:text-white">3 Notified</p>
          </div>
        </div>
      </div>

      <div className="bg-neutral-50 dark:bg-neutral-800/50 rounded-2xl p-6 border border-neutral-200 dark:border-neutral-700">
        <h3 className="font-bold mb-4 dark:text-white">Emergency Log</h3>
        <div className="space-y-3">
          {logs.length === 0 ? (
            <p className="text-neutral-400 text-sm italic">No recent emergency events.</p>
          ) : (
            logs.map((log, i) => (
              <div key={i} className="flex gap-4 text-sm">
                <span className="text-neutral-400 font-mono">{log.time}</span>
                <span className="text-neutral-700 dark:text-neutral-300">{log.msg}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
