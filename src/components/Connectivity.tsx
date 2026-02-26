import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Bluetooth, Sliders, Activity, Info, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { useBluetooth } from '../hooks/useBluetooth';

import { HandVisualizer } from './HandVisualizer';

export const Connectivity: React.FC = () => {
  const { gloveData, setGloveData, isGloveConnected, setIsGloveConnected, mode } = useApp();
  const { connect, disconnect, device, error } = useBluetooth();
  const [isManual, setIsManual] = useState(true);

  const fingerNames = ['Thumb', 'Index', 'Middle', 'Ring', 'Pinky'];

  const handleFingerChange = (index: number, value: number) => {
    const newFingers = [...gloveData.fingers];
    newFingers[index] = value;
    setGloveData({ ...gloveData, fingers: newFingers });
  };

  const handleWristChange = (axis: 'x' | 'y' | 'z', value: number) => {
    setGloveData({
      ...gloveData,
      wrist: { ...gloveData.wrist, [axis]: value }
    });
  };

  const handleConnect = async () => {
    const server = await connect();
    if (server) {
      setIsGloveConnected(true);
      setIsManual(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className={cn(
            "text-3xl font-bold",
            mode === 'child' ? "text-orange-500 font-serif" : "text-neutral-900 dark:text-white"
          )}>Glove Link</h2>
          <p className="text-neutral-500 dark:text-neutral-400">Connect your hardware or use manual controls.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsManual(!isManual)}
            className={cn(
              "px-4 py-2 rounded-xl flex items-center gap-2 font-medium transition-all",
              isManual 
                ? "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400" 
                : "bg-neutral-100 dark:bg-neutral-800 text-neutral-500"
            )}
          >
            <Sliders className="w-4 h-4" /> Manual Override
          </button>
          
          <button
            onClick={isGloveConnected ? disconnect : handleConnect}
            className={cn(
              "px-6 py-2 rounded-xl flex items-center gap-2 font-bold transition-all shadow-lg",
              isGloveConnected 
                ? "bg-red-500 text-white shadow-red-500/20" 
                : "bg-indigo-600 text-white shadow-indigo-500/20"
            )}
          >
            <Bluetooth className="w-5 h-5" />
            {isGloveConnected ? 'Disconnect' : 'Connect Glove'}
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-600 dark:text-red-400 text-sm flex items-center gap-2">
          <Info className="w-4 h-4" /> {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Finger Data */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white dark:bg-neutral-900 p-6 rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-sm"
        >
          <div className="flex items-center gap-2 mb-6">
            <Activity className="text-indigo-500 w-5 h-5" />
            <h3 className="font-bold dark:text-white">Finger Flex Sensors</h3>
          </div>
          
          <div className="space-y-6">
            {fingerNames.map((name, i) => (
              <div key={name} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-600 dark:text-neutral-400">{name}</span>
                  <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{gloveData.fingers[i]}%</span>
                </div>
                <div className="h-3 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${gloveData.fingers[i]}%` }}
                    className={cn(
                      "h-full rounded-full transition-all duration-300",
                      mode === 'child' ? "bg-gradient-to-r from-yellow-400 to-orange-500" : "bg-indigo-600"
                    )}
                  />
                </div>
                {isManual && (
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={gloveData.fingers[i]}
                    onChange={(e) => handleFingerChange(i, parseInt(e.target.value))}
                    className="w-full h-1 bg-neutral-200 dark:bg-neutral-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Wrist Orientation */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white dark:bg-neutral-900 p-6 rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-sm flex flex-col"
        >
          <div className="flex items-center gap-2 mb-6">
            <RefreshCw className="text-emerald-500 w-5 h-5" />
            <h3 className="font-bold dark:text-white">Wrist Orientation (IMU)</h3>
          </div>

          <div className="flex-1 flex items-center justify-center py-10">
            <HandVisualizer 
              fingers={gloveData.fingers} 
              isChild={mode === 'child'} 
              className="scale-110"
            />
          </div>

          <div className="grid grid-cols-3 gap-4 mt-6">
            {(['x', 'y', 'z'] as const).map((axis) => (
              <div key={axis} className="space-y-2">
                <label className="text-xs font-bold text-neutral-400 uppercase">{axis}-Axis</label>
                <div className="font-mono text-center p-2 bg-neutral-50 dark:bg-neutral-800 rounded-lg dark:text-white">
                  {gloveData.wrist[axis]}°
                </div>
                {isManual && (
                  <input 
                    type="range" 
                    min="-180" 
                    max="180" 
                    value={gloveData.wrist[axis]}
                    onChange={(e) => handleWristChange(axis, parseInt(e.target.value))}
                    className="w-full h-1 bg-neutral-200 dark:bg-neutral-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                  />
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
