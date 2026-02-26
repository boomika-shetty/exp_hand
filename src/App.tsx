import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { Connectivity } from './components/Connectivity';
import { Calibration } from './components/Calibration';
import { Academy } from './components/Academy';
import { Profile } from './components/Profile';
import { ProfileSetup } from './components/ProfileSetup';
import { SOS } from './components/SOS';
import { Menu, Hand, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';
import { useSpeech } from './hooks/useSpeech';

const AppContent: React.FC = () => {
  const { profile, mode, theme, gloveData } = useApp();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { speak } = useSpeech(mode, profile?.gender || 'male', profile?.targetLanguage || 'English');
  const [lastGesture, setLastGesture] = useState<string | null>(null);

  // Global gesture detection for speech
  useEffect(() => {
    if (!profile) return;
    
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
        speak(gesture);
      }
    } else {
      setLastGesture(null);
    }
  }, [gloveData, lastGesture, speak, profile]);

  if (!profile) {
    return <ProfileSetup />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard setActiveTab={setActiveTab} />;
      case 'connectivity': return <Connectivity />;
      case 'calibration': return <Calibration />;
      case 'academy': return <Academy />;
      case 'profile': return <Profile />;
      case 'sos': return <SOS />;
      default: return <Dashboard setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className={cn(
      "flex min-h-screen transition-colors duration-500",
      theme === 'dark' ? "bg-neutral-950" : "bg-neutral-50",
      mode === 'child' && theme === 'light' && "bg-orange-50/30"
    )}>
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
      />
      
      <main className={cn(
        "flex-1 lg:ml-72 p-4 md:p-8 lg:p-12 transition-all duration-300",
        mode === 'child' && "font-sans"
      )}>
        {/* Mobile Header */}
        <div className="lg:hidden flex items-center justify-between mb-8">
          {activeTab !== 'dashboard' ? (
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={cn(
                "p-2 rounded-xl shadow-sm border",
                mode === 'child' 
                  ? "bg-orange-100 border-orange-200 text-orange-600" 
                  : "bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 dark:text-white"
              )}
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
          ) : (
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className={cn(
                "p-2 rounded-xl shadow-sm border",
                mode === 'child' 
                  ? "bg-orange-100 border-orange-200 text-orange-600" 
                  : "bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 dark:text-white"
              )}
            >
              <Menu className="w-6 h-6" />
            </button>
          )}
          <div className="flex items-center gap-2">
            <div className={cn(
              "w-8 h-8 rounded-lg flex items-center justify-center",
              mode === 'child' ? "bg-orange-500" : "bg-indigo-600"
            )}>
              <Hand className="w-5 h-5 text-white" />
            </div>
            <span className={cn(
              "font-bold dark:text-white",
              mode === 'child' && "font-serif text-orange-600"
            )}>ExpressiveHands</span>
          </div>
          <div className="w-10" /> {/* Spacer */}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
