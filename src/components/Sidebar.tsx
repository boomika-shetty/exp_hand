import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  LayoutDashboard, 
  Bluetooth, 
  Settings2, 
  GraduationCap, 
  UserCircle, 
  Moon, 
  Sun,
  LogOut,
  Menu,
  X,
  ChevronDown,
  PlusCircle,
  Users,
  Hand
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, isOpen, setIsOpen }) => {
  const { mode, setMode, theme, setTheme, profile, profiles, switchProfile, activeProfileId } = useApp();
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'connectivity', label: 'Glove Link', icon: Bluetooth },
    { id: 'calibration', label: 'Calibration', icon: Settings2 },
    { id: 'academy', label: 'The Academy', icon: GraduationCap },
    { id: 'profile', label: 'Profile', icon: UserCircle },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside 
        className={cn(
          "fixed top-0 left-0 h-full w-72 bg-white dark:bg-neutral-900 border-r border-neutral-200 dark:border-neutral-800 z-50 transition-all duration-300 ease-in-out lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
          mode === 'child' && "border-r-4 border-orange-400"
        )}
      >
        <div className="flex flex-col h-full p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-3">
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center shadow-lg",
                mode === 'child' ? "bg-orange-500 shadow-orange-500/30" : "bg-indigo-600 shadow-indigo-500/30"
              )}>
                <Hand className="text-white w-6 h-6" />
              </div>
              <h1 className={cn(
                "text-xl font-bold dark:text-white",
                mode === 'child' && "font-serif text-orange-600 dark:text-orange-400"
              )}>ExpressiveHands</h1>
            </div>
            <button onClick={() => setIsOpen(false)} className="lg:hidden p-2 text-neutral-500">
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* User Info / Profile Switcher */}
          <div className="relative mb-8">
            <button 
              onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
              className="w-full p-4 bg-neutral-50 dark:bg-neutral-800/50 rounded-2xl border border-neutral-200 dark:border-neutral-700 flex items-center justify-between hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center text-lg font-bold text-indigo-600 dark:text-indigo-400">
                  {profile?.name[0].toUpperCase()}
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold dark:text-white truncate max-w-[120px]">{profile?.name}</p>
                  <p className="text-[10px] text-neutral-500 dark:text-neutral-400 capitalize">{mode} Mode</p>
                </div>
              </div>
              <ChevronDown className={cn("w-4 h-4 text-neutral-400 transition-transform", isProfileMenuOpen && "rotate-180")} />
            </button>

            <AnimatePresence>
              {isProfileMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-neutral-800 rounded-2xl border border-neutral-200 dark:border-neutral-700 shadow-xl z-50 overflow-hidden"
                >
                  <div className="p-2 max-h-60 overflow-y-auto">
                    {profiles.map(p => (
                      <button
                        key={p.id}
                        onClick={() => {
                          switchProfile(p.id);
                          setIsProfileMenuOpen(false);
                        }}
                        className={cn(
                          "w-full flex items-center gap-3 p-3 rounded-xl transition-all",
                          p.id === activeProfileId 
                            ? "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400" 
                            : "hover:bg-neutral-50 dark:hover:bg-neutral-700/50 text-neutral-600 dark:text-neutral-300"
                        )}
                      >
                        <div className="w-8 h-8 bg-neutral-200 dark:bg-neutral-700 rounded-full flex items-center justify-center text-xs font-bold">
                          {p.name[0].toUpperCase()}
                        </div>
                        <span className="text-sm font-medium truncate">{p.name}</span>
                      </button>
                    ))}
                  </div>
                  <div className="p-2 border-t border-neutral-100 dark:border-neutral-700">
                    <button 
                      onClick={() => {
                        switchProfile(''); // Trigger setup
                        setIsProfileMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-700/50 text-indigo-600 dark:text-indigo-400 transition-all"
                    >
                      <PlusCircle className="w-5 h-5" />
                      <span className="text-sm font-bold">Add New Profile</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (window.innerWidth < 1024) setIsOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all group",
                  activeTab === item.id 
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20" 
                    : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                )}
              >
                <item.icon className={cn("w-5 h-5", activeTab === item.id ? "text-white" : "group-hover:text-indigo-500")} />
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </nav>

          {/* Bottom Controls */}
          <div className="mt-auto space-y-4 pt-6 border-t border-neutral-200 dark:border-neutral-800">
            {/* Theme Toggle */}
            <button 
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-all"
            >
              <div className="flex items-center gap-3">
                {theme === 'dark' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                <span className="text-sm font-medium">{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>
              </div>
              <div className={cn(
                "w-8 h-4 rounded-full relative transition-colors",
                theme === 'dark' ? "bg-indigo-600" : "bg-neutral-300"
              )}>
                <motion.div 
                  animate={{ x: theme === 'dark' ? 16 : 2 }}
                  className="absolute top-1 w-2 h-2 bg-white rounded-full"
                />
              </div>
            </button>
          </div>
        </div>
      </motion.aside>
    </>
  );
};


const Sparkles = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    <path d="M5 3v4" /><path d="M19 17v4" /><path d="M3 5h4" /><path d="M17 19h4" />
  </svg>
);
