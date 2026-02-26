import React, { createContext, useContext, useState, useEffect } from 'react';

export type UserMode = 'child' | 'adult';
export type Theme = 'light' | 'dark';
export type SignLanguage = 'ASL' | 'ISL';
export type TargetLanguage = 'English';

interface UserProfile {
  id: string;
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  signLanguage: SignLanguage;
  targetLanguage: TargetLanguage;
  parentalControlEnabled: boolean;
  parentalPin?: string;
  avatar?: string;
}

interface GloveData {
  fingers: number[]; // 0-100
  wrist: { x: number; y: number; z: number };
}

interface Calibration {
  min: number[];
  max: number[];
}

interface AppState {
  profiles: UserProfile[];
  activeProfileId: string | null;
  profile: UserProfile | null;
  mode: UserMode;
  theme: Theme;
  gloveData: GloveData;
  isGloveConnected: boolean;
  calibration: Calibration;
  xp: number;
  streak: number;
  addProfile: (profile: Omit<UserProfile, 'id'>) => void;
  switchProfile: (id: string) => void;
  deleteProfile: (id: string) => void;
  setMode: (mode: UserMode) => void;
  setTheme: (theme: Theme) => void;
  setGloveData: (data: GloveData) => void;
  setIsGloveConnected: (connected: boolean) => void;
  setCalibration: (cal: Calibration) => void;
  addXP: (amount: number) => void;
  updateProfile: (id: string, updates: Partial<UserProfile>) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profiles, setProfiles] = useState<UserProfile[]>(() => {
    const saved = localStorage.getItem('eh_profiles');
    return saved ? JSON.parse(saved) : [];
  });
  const [activeProfileId, setActiveProfileId] = useState<string | null>(() => {
    return localStorage.getItem('eh_active_profile_id');
  });

  const [mode, setMode] = useState<UserMode>('adult');
  const [theme, setTheme] = useState<Theme>(() => {
    return (localStorage.getItem('eh_theme') as Theme) || 'dark';
  });

  useEffect(() => {
    localStorage.setItem('eh_profiles', JSON.stringify(profiles));
  }, [profiles]);

  useEffect(() => {
    if (activeProfileId) {
      localStorage.setItem('eh_active_profile_id', activeProfileId);
    } else {
      localStorage.removeItem('eh_active_profile_id');
    }
  }, [activeProfileId]);

  useEffect(() => {
    localStorage.setItem('eh_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const profile = profiles.find(p => p.id === activeProfileId) || null;

  useEffect(() => {
    if (profile) {
      // Strict age-based mode: < 18 is child, >= 18 is adult
      setMode(profile.age < 18 ? 'child' : 'adult');
    }
  }, [profile]);

  const addProfile = (p: Omit<UserProfile, 'id'>) => {
    const newProfile = { ...p, id: crypto.randomUUID() };
    setProfiles(prev => [...prev, newProfile]);
    setActiveProfileId(newProfile.id);
  };

  const switchProfile = (id: string) => setActiveProfileId(id);
  
  const deleteProfile = (id: string) => {
    setProfiles(prev => prev.filter(p => p.id !== id));
    if (activeProfileId === id) setActiveProfileId(null);
  };

  const updateProfile = (id: string, updates: Partial<UserProfile>) => {
    setProfiles(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const [isGloveConnected, setIsGloveConnected] = useState(false);
  const [gloveData, setGloveData] = useState<GloveData>({
    fingers: [0, 0, 0, 0, 0],
    wrist: { x: 0, y: 0, z: 0 }
  });
  const [calibration, setCalibration] = useState<Calibration>({
    min: [0, 0, 0, 0, 0],
    max: [255, 255, 255, 255, 255]
  });
  const [xp, setXP] = useState(0);
  const [streak, setStreak] = useState(1);

  const addXP = (amount: number) => setXP(prev => prev + amount);

  return (
    <AppContext.Provider value={{
      profiles, activeProfileId, profile,
      addProfile, switchProfile, deleteProfile,
      mode, setMode,
      theme, setTheme,
      gloveData, setGloveData,
      isGloveConnected, setIsGloveConnected,
      calibration, setCalibration,
      xp, streak, addXP, updateProfile
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
