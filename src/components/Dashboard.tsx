import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Mic, 
  MessageSquare, 
  Zap, 
  TrendingUp, 
  ShieldAlert,
  ArrowRight,
  Sparkles,
  Volume2,
  Send,
  Hand,
  Bluetooth,
  Settings2,
  GraduationCap,
  UserCircle,
  Globe
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { useSpeech } from '../hooks/useSpeech';
import { SIGNS } from '../constants/signs';
import { SignLanguage, TargetLanguage } from '../context/AppContext';
import { HandVisualizer } from './HandVisualizer';

interface DashboardProps {
  setActiveTab: (tab: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ setActiveTab }) => {
  const { mode, profile, gloveData, xp, streak, updateProfile } = useApp();
  const { speak } = useSpeech(mode, profile?.gender || 'male', profile?.targetLanguage || 'English');
  const [lastGesture, setLastGesture] = useState<string | null>(null);
  const [ttsText, setTtsText] = useState('');

  const mobileFeatures = [
    { id: 'dashboard', label: 'Home', icon: Hand, color: 'bg-indigo-500' },
    { id: 'connectivity', label: 'Link', icon: Bluetooth, color: 'bg-blue-500' },
    { id: 'calibration', label: 'Fix', icon: Settings2, color: 'bg-emerald-500' },
    { id: 'academy', label: 'Learn', icon: GraduationCap, color: 'bg-orange-500' },
    { id: 'profile', label: 'Me', icon: UserCircle, color: 'bg-purple-500' },
    { id: 'sos', label: 'Help', icon: ShieldAlert, color: 'bg-red-500' },
  ];

  // Simulated gesture detection
  useEffect(() => {
    const fingers = gloveData.fingers;
    let gesture = null;

    if (fingers.every(f => f > 70)) gesture = "Hello";
    else if (fingers[1] > 70 && fingers[2] > 70 && fingers[0] < 30 && fingers[3] < 30 && fingers[4] < 30) gesture = "Peace";
    else if (fingers[0] < 30 && fingers[1] < 30 && fingers.slice(2).every(f => f > 70)) gesture = "OK";
    else if (fingers[0] > 70 && fingers.slice(1).every(f => f < 30)) gesture = "Good Job";
    else if (fingers[1] > 70 && fingers.slice(0, 1).concat(fingers.slice(2)).every(f => f < 30)) gesture = "Point";
    else if (fingers[1] > 70 && fingers[4] > 70 && fingers[0] < 30 && fingers[2] < 30 && fingers[3] < 30) gesture = "Rock On";
    else if (fingers[0] > 70 && fingers[1] > 70 && fingers[4] > 70 && fingers[2] < 30 && fingers[3] < 30) gesture = "I Love You";
    else if (fingers[0] > 70 && fingers[4] > 70 && fingers.slice(1, 4).every(f => f < 30)) gesture = "Call Me";

    if (gesture) {
      if (gesture !== lastGesture) {
        setLastGesture(gesture);
      }
    } else {
      setLastGesture(null);
    }
  }, [gloveData, lastGesture]);

  const handleTtsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (ttsText.trim()) {
      speak(ttsText);
      setTtsText('');
    }
  };

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className={cn(
            "text-4xl font-black tracking-tight mb-2",
            mode === 'child' ? "text-orange-500 font-serif" : "text-neutral-900 dark:text-white"
          )}>
            {mode === 'child' ? `Hi, ${profile?.name}! 🎈` : `Welcome back, ${profile?.name}`}
          </h2>
          <p className="text-neutral-500 dark:text-neutral-300 font-medium">
            {mode === 'child' ? "Let's play and learn together!" : "Your translation system is active and ready."}
          </p>
        </div>
      </div>

      {/* Mobile Navigation Circles - Only on Mobile */}
      <div className="lg:hidden grid grid-cols-3 gap-6 py-4">
        {mobileFeatures.map((feature) => (
          <button
            key={feature.id}
            onClick={() => setActiveTab(feature.id)}
            className="flex flex-col items-center gap-2 group"
          >
            <div className={cn(
              "w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-90",
              mode === 'child' ? "bg-white border-4 border-orange-200" : feature.color
            )}>
              <feature.icon className={cn("w-8 h-8", mode === 'child' ? "text-orange-500" : "text-white")} />
            </div>
            <span className={cn(
              "text-[10px] font-black uppercase tracking-widest",
              mode === 'child' ? "text-orange-600" : "text-neutral-500 dark:text-neutral-400"
            )}>{feature.label}</span>
          </button>
        ))}
      </div>

      {/* Language Toggles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className={cn(
          "p-6 rounded-3xl border bg-white dark:bg-neutral-900",
          mode === 'child' ? "border-orange-200" : "border-neutral-200 dark:border-neutral-800"
        )}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Globe className={cn("w-5 h-5", mode === 'child' ? "text-orange-500" : "text-indigo-500")} />
              <h3 className={cn("font-bold dark:text-white", mode === 'child' && "font-serif text-orange-600")}>Translation Settings</h3>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <p className="text-[10px] font-black text-neutral-400 uppercase mb-2">Sign Language</p>
              <div className="flex p-1 bg-neutral-100 dark:bg-neutral-800 rounded-xl">
                {(['ASL', 'ISL'] as SignLanguage[]).map((sl) => (
                  <button
                    key={sl}
                    onClick={() => profile && updateProfile(profile.id, { signLanguage: sl })}
                    className={cn(
                      "flex-1 py-2 rounded-lg text-xs font-bold transition-all",
                      profile?.signLanguage === sl 
                        ? "bg-white dark:bg-neutral-700 text-indigo-600 dark:text-white shadow-sm" 
                        : "text-neutral-500"
                    )}
                  >
                    {sl}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Stats Summary - Simplified for Mobile */}
        <div className="grid grid-cols-2 gap-4">
          <StatCard 
            icon={Zap} 
            label="XP" 
            value={xp.toString()} 
            color={mode === 'child' ? "bg-yellow-400" : "bg-yellow-500"}
            trend="+120"
          />
          <StatCard 
            icon={TrendingUp} 
            label="Streak" 
            value={`${streak}d`} 
            color={mode === 'child' ? "bg-orange-400" : "bg-orange-500"}
            trend="Hot!"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Real-time Translation */}
        <div className="lg:col-span-2 space-y-8">
          <div className={cn(
            "bg-white dark:bg-neutral-900 rounded-3xl border shadow-sm overflow-hidden",
            mode === 'child' ? "border-orange-200" : "border-neutral-200 dark:border-neutral-800"
          )}>
            <div className="p-6 border-b border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Mic className={cn(mode === 'child' ? "text-orange-500" : "text-indigo-500", "w-5 h-5")} />
                <h3 className={cn("font-bold dark:text-white", mode === 'child' && "font-serif text-orange-600")}>Live Translation</h3>
              </div>
            </div>
            
            <div className="p-12 flex flex-col items-center justify-center min-h-[400px] text-center">
              <div className="mb-8">
                <HandVisualizer 
                  fingers={gloveData.fingers} 
                  isChild={mode === 'child'} 
                  className="scale-75 md:scale-100"
                />
              </div>
              
              <AnimatePresence mode="wait">
                {lastGesture ? (
                  <motion.div
                    key={lastGesture}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.2 }}
                    className="space-y-4"
                  >
                    <div className={cn(
                      "text-7xl font-black",
                      mode === 'child' ? "text-orange-500 font-serif" : "text-indigo-600 dark:text-indigo-400"
                    )}>
                      {lastGesture}
                    </div>
                    <p className="text-neutral-400 font-medium">Detected with 98% confidence</p>
                  </motion.div>
                ) : (
                  <div className="space-y-4">
                    <div className={cn(
                      "w-20 h-20 rounded-full flex items-center justify-center mx-auto",
                      mode === 'child' ? "bg-yellow-50" : "bg-neutral-50 dark:bg-neutral-800"
                    )}>
                      <Volume2 className={cn("w-10 h-10", mode === 'child' ? "text-yellow-300" : "text-neutral-300")} />
                    </div>
                    <p className="text-neutral-400">Perform a gesture to see translation</p>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Text to Speech Section */}
          <div className={cn(
            "bg-white dark:bg-neutral-900 rounded-3xl border shadow-sm p-6",
            mode === 'child' ? "border-orange-200" : "border-neutral-200 dark:border-neutral-800"
          )}>
            <div className="flex items-center gap-2 mb-6">
              <Volume2 className={cn(mode === 'child' ? "text-orange-500" : "text-indigo-500", "w-5 h-5")} />
              <h3 className={cn("font-bold dark:text-white", mode === 'child' && "font-serif text-orange-600")}>Text to Speech</h3>
            </div>
            <form onSubmit={handleTtsSubmit} className="flex gap-4">
              <input
                type="text"
                value={ttsText}
                onChange={(e) => setTtsText(e.target.value)}
                placeholder={mode === 'child' ? "Type something to say! 🗣️" : "Type something to speak..."}
                className={cn(
                  "flex-1 px-6 py-4 rounded-2xl border text-neutral-900 dark:text-white outline-none transition-all",
                  mode === 'child' 
                    ? "bg-yellow-50 border-yellow-200 focus:ring-2 focus:ring-orange-400" 
                    : "bg-neutral-50 dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700 focus:ring-2 focus:ring-indigo-500"
                )}
              />
              <button
                type="submit"
                className={cn(
                  "px-6 py-4 text-white rounded-2xl font-bold flex items-center gap-2 transition-all shadow-lg",
                  mode === 'child' 
                    ? "bg-orange-500 hover:bg-orange-600 shadow-orange-500/20" 
                    : "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-500/20"
                )}
              >
                <Send className="w-5 h-5" /> {mode === 'child' ? "Say It!" : "Speak"}
              </button>
            </form>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <h3 className={cn("font-bold px-2 dark:text-white", mode === 'child' && "font-serif text-orange-600")}>Quick Actions</h3>
          <div className="space-y-3">
            <ActionButton 
              label={mode === 'child' ? "Academy Fun" : "Start Practice"} 
              desc={mode === 'child' ? "Learn new signs with games!" : "Improve your sign accuracy"} 
              icon={ArrowRight}
              onClick={() => setActiveTab('academy')}
              isChild={mode === 'child'}
            />
            <ActionButton 
              label={mode === 'child' ? "Fix My Glove" : "Check Hardware"} 
              desc={mode === 'child' ? "Make sure everything works!" : "Calibrate your smart glove"} 
              icon={ArrowRight}
              onClick={() => setActiveTab('calibration')}
              isChild={mode === 'child'}
            />
            <div 
              onClick={() => setActiveTab('sos')}
              className={cn(
                "p-6 rounded-2xl text-white shadow-lg cursor-pointer transition-all",
                mode === 'child' ? "bg-red-400 hover:bg-red-500 shadow-red-400/20" : "bg-red-500 hover:bg-red-600 shadow-red-500/20"
              )}
            >
              <div className="flex items-center justify-between mb-2">
                <ShieldAlert className="w-6 h-6" />
                <span className="text-[10px] font-black uppercase tracking-widest opacity-80">Emergency</span>
              </div>
              <h4 className="font-bold text-lg">{mode === 'child' ? "Help Me!" : "SOS Trigger"}</h4>
              <p className="text-xs text-red-100">{mode === 'child' ? "Call for help right now" : "Broadcast location to emergency contacts"}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon: Icon, label, value, color, trend }: any) => (
  <div className="bg-white dark:bg-neutral-900 p-6 rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-sm">
    <div className="flex items-center justify-between mb-4">
      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center text-white", color)}>
        <Icon className="w-5 h-5" />
      </div>
      <span className="text-[10px] font-bold text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-lg">
        {trend}
      </span>
    </div>
    <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-1">{label}</p>
    <p className="text-2xl font-black dark:text-white">{value}</p>
  </div>
);

const ActionButton = ({ label, desc, icon: Icon, onClick, isChild }: any) => (
  <button 
    onClick={onClick}
    className={cn(
      "w-full p-4 bg-white dark:bg-neutral-900 border rounded-2xl flex items-center justify-between group transition-all",
      isChild ? "border-orange-100 hover:border-orange-400" : "border-neutral-200 dark:border-neutral-800 hover:border-indigo-500"
    )}
  >
    <div className="text-left">
      <h4 className={cn(
        "font-bold transition-colors",
        isChild ? "text-orange-600 group-hover:text-orange-700" : "dark:text-white group-hover:text-indigo-600"
      )}>{label}</h4>
      <p className="text-xs text-neutral-500">{desc}</p>
    </div>
    <Icon className={cn(
      "w-5 h-5 transition-all transform group-hover:translate-x-1",
      isChild ? "text-orange-300 group-hover:text-orange-500" : "text-neutral-300 group-hover:text-indigo-500"
    )} />
  </button>
);
