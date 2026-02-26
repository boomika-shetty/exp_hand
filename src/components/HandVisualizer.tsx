import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface HandVisualizerProps {
  fingers: number[]; // 0 (closed) to 100 (open)
  className?: string;
  isChild?: boolean;
}

export const HandVisualizer: React.FC<HandVisualizerProps> = ({ fingers, className, isChild }) => {
  // Finger order: Thumb, Index, Middle, Ring, Pinky
  const fingerNames = ['Thumb', 'Index', 'Middle', 'Ring', 'Pinky'];
  
  // Realistic finger heights (relative)
  const fingerHeights = [60, 85, 100, 90, 70];
  const fingerWidths = ['22%', '18%', '18%', '18%', '16%'];

  // Skin tones - more realistic palette
  const skinBase = isChild ? "#f3c5a3" : "#dcae96";
  const skinDark = isChild ? "#e6b08a" : "#bb8d78";
  const skinLight = isChild ? "#ffdbac" : "#f1c27d";

  return (
    <div className={cn("relative w-72 h-80 flex items-end justify-center perspective-1000", className)}>
      {/* Palm */}
      <div 
        className={cn(
          "relative w-40 h-44 rounded-[50px] shadow-2xl transform-style-3d rotate-x-10",
        )}
        style={{ 
          background: `linear-gradient(135deg, ${skinBase} 0%, ${skinDark} 100%)`,
          boxShadow: `inset 0 -10px 20px ${skinDark}, inset 0 10px 20px ${skinLight}, 0 20px 40px rgba(0,0,0,0.3)`
        }}
      >
        {/* Hardware Base (Glove part) */}
        <div className="absolute inset-4 rounded-[35px] border-2 border-black/10 bg-black/5 pointer-events-none" />

        {/* Fingers Container */}
        <div className="absolute -top-32 left-0 right-0 flex justify-between px-2 items-end h-32">
          {fingers.map((flex, i) => {
            const isThumb = i === 0;
            return (
              <div 
                key={i} 
                className={cn(
                  "relative flex flex-col items-center",
                  isThumb ? "absolute -left-12 bottom-4 rotate-[-35deg]" : ""
                )} 
                style={{ width: fingerWidths[i] }}
              >
                {/* Finger Segment 1 (Base) */}
                <motion.div
                  animate={{ 
                    rotateX: (1 - flex / 100) * -45,
                    y: (1 - flex / 100) * (fingerHeights[i] * 0.2)
                  }}
                  className="w-full rounded-t-full origin-bottom relative"
                  style={{ 
                    height: `${fingerHeights[i] * 0.6}px`,
                    background: `linear-gradient(to bottom, ${skinLight} 0%, ${skinBase} 100%)`,
                    boxShadow: `inset 0 2px 5px rgba(255,255,255,0.5), 0 5px 15px rgba(0,0,0,0.1)`
                  }}
                >
                  {/* Hardware Sensor Strip */}
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-1 h-3/4 bg-neutral-800/40 rounded-full" />
                  
                  {/* Finger Segment 2 (Tip) */}
                  <motion.div
                    animate={{ 
                      rotateX: (1 - flex / 100) * -60,
                    }}
                    className="w-full rounded-t-full origin-bottom absolute -top-[80%]"
                    style={{ 
                      height: `${fingerHeights[i] * 0.5}px`,
                      background: `linear-gradient(to bottom, ${skinLight} 0%, ${skinBase} 100%)`,
                      boxShadow: `inset 0 2px 5px rgba(255,255,255,0.5), 0 -2px 5px rgba(0,0,0,0.1)`
                    }}
                  >
                    {/* Hardware Sensor Tip */}
                    <div className="absolute top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-neutral-800/60 rounded-full" />
                    
                    {/* Nail */}
                    <div 
                      className="absolute top-1.5 left-1/2 -translate-x-1/2 w-3/4 h-5 rounded-full opacity-40"
                      style={{ 
                        background: 'linear-gradient(to bottom, #fff 0%, #f0f0f0 100%)',
                        boxShadow: '0 1px 2px rgba(0,0,0,0.1)'
                      }}
                    />
                  </motion.div>
                </motion.div>
                <span className={cn(
                  "text-[8px] font-black uppercase opacity-40 dark:text-white",
                  isThumb ? "mt-12" : "mt-6"
                )}>
                  {fingerNames[i]}
                </span>
              </div>
            );
          })}
        </div>
        
        {/* Wrist Connection */}
        <div 
          className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-28 h-24 rounded-b-[45px]"
          style={{ 
            background: `linear-gradient(to bottom, ${skinBase} 0%, ${skinDark} 100%)`,
            boxShadow: `inset 0 10px 20px rgba(0,0,0,0.1)`
          }}
        >
          {/* Hardware Connector */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-12 h-4 bg-neutral-800 rounded-full flex gap-1 px-2 items-center">
            <div className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse" />
            <div className="w-1 h-1 bg-neutral-600 rounded-full" />
            <div className="w-1 h-1 bg-neutral-600 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
};
