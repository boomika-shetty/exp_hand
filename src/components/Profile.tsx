import React from 'react';
import { useApp } from '../context/AppContext';
import { User, Mail, Shield, Bell, LogOut, Edit2, Volume2, Languages, Globe } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export const Profile: React.FC = () => {
  const { profile, mode, updateProfile, deleteProfile } = useApp();

  if (!profile) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold dark:text-white">Your Profile</h2>
        <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl font-bold text-sm hover:bg-indigo-700 transition-all">
          <Edit2 className="w-4 h-4" /> Edit Profile
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="bg-white dark:bg-neutral-900 p-8 rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-sm text-center">
          <div className="relative inline-block mb-6">
            <div className="w-32 h-32 bg-neutral-100 dark:bg-neutral-800 rounded-full flex items-center justify-center text-4xl font-black text-neutral-400 border-4 border-white dark:border-neutral-800 shadow-xl">
              {profile.name[0].toUpperCase()}
            </div>
            <div className="absolute bottom-0 right-0 w-10 h-10 bg-indigo-600 rounded-full border-4 border-white dark:border-neutral-900 flex items-center justify-center text-white">
              <User className="w-4 h-4" />
            </div>
          </div>
          
          <h3 className="text-2xl font-bold dark:text-white mb-1">{profile.name}</h3>
          <p className="text-neutral-500 dark:text-neutral-400 text-sm mb-6 capitalize">{mode} Account • {profile.age} Years Old</p>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-neutral-50 dark:bg-neutral-800/50 rounded-2xl">
              <p className="text-[10px] font-bold text-neutral-400 uppercase">Level</p>
              <p className="font-bold dark:text-white">12</p>
            </div>
            <div className="p-3 bg-neutral-50 dark:bg-neutral-800/50 rounded-2xl">
              <p className="text-[10px] font-bold text-neutral-400 uppercase">Rank</p>
              <p className="font-bold dark:text-white">Pro</p>
            </div>
          </div>
        </div>

        {/* Settings Groups */}
        <div className="lg:col-span-2 space-y-6">
          <SettingsGroup title="Account Settings">
            <SettingsItem icon={Mail} label="Email Address" value="user@example.com" />
            <SettingsItem icon={Shield} label="Privacy & Security" value="High Protection" />
            <SettingsItem icon={Bell} label="Notifications" value="Enabled" />
          </SettingsGroup>

          <SettingsGroup title="Voice & Speech">
            <div className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-neutral-100 dark:bg-neutral-800 rounded-xl flex items-center justify-center text-neutral-500">
                    <Languages className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-sm dark:text-white">Sign Language</p>
                    <p className="text-xs text-neutral-500">Currently using {profile.signLanguage}</p>
                  </div>
                </div>
                <select 
                  value={profile.signLanguage}
                  onChange={(e) => updateProfile(profile.id, { signLanguage: e.target.value as any })}
                  className="bg-neutral-100 dark:bg-neutral-800 text-sm font-bold px-3 py-1 rounded-lg outline-none dark:text-white"
                >
                  <option value="ASL">ASL (American)</option>
                  <option value="ISL">ISL (Indian)</option>
                </select>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-neutral-100 dark:bg-neutral-800 rounded-xl flex items-center justify-center text-neutral-500">
                    <Volume2 className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-sm dark:text-white">Voice Gender</p>
                    <p className="text-xs text-neutral-500">Currently using {profile.gender} voice</p>
                  </div>
                </div>
                <select 
                  value={profile.gender}
                  onChange={(e) => updateProfile(profile.id, { gender: e.target.value as any })}
                  className="bg-neutral-100 dark:bg-neutral-800 text-sm font-bold px-3 py-1 rounded-lg outline-none dark:text-white"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
          </SettingsGroup>

          <SettingsGroup title="Parental Controls">
            <div className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-neutral-100 dark:bg-neutral-800 rounded-xl flex items-center justify-center text-neutral-500">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-sm dark:text-white">Parental Lock</p>
                    <p className="text-xs text-neutral-500">{profile.parentalControlEnabled ? 'Enabled' : 'Disabled'} for Child Mode</p>
                  </div>
                </div>
                <button 
                  onClick={() => updateProfile(profile.id, { parentalControlEnabled: !profile.parentalControlEnabled })}
                  className={cn(
                    "w-12 h-6 rounded-full transition-all relative",
                    profile.parentalControlEnabled ? "bg-indigo-600" : "bg-neutral-300 dark:bg-neutral-700"
                  )}
                >
                  <div className={cn(
                    "absolute top-1 w-4 h-4 bg-white rounded-full transition-all",
                    profile.parentalControlEnabled ? "right-1" : "left-1"
                  )} />
                </button>
              </div>
              {profile.parentalControlEnabled && (
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-neutral-500">Parental PIN</p>
                  <input 
                    type="password" 
                    maxLength={4}
                    value={profile.parentalPin}
                    onChange={(e) => updateProfile(profile.id, { parentalPin: e.target.value })}
                    className="w-16 bg-neutral-100 dark:bg-neutral-800 text-center font-black rounded-lg py-1 outline-none dark:text-white"
                  />
                </div>
              )}
            </div>
          </SettingsGroup>

          <button 
            onClick={() => deleteProfile(profile.id)}
            className="w-full p-4 bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-400 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-red-100 transition-all"
          >
            <LogOut className="w-5 h-5" /> Delete Profile
          </button>
        </div>
      </div>
    </div>
  );
};

const SettingsGroup = ({ title, children }: any) => (
  <div className="bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-sm overflow-hidden">
    <div className="p-4 bg-neutral-50 dark:bg-neutral-800/50 border-b border-neutral-100 dark:border-neutral-800">
      <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-widest">{title}</h4>
    </div>
    <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
      {children}
    </div>
  </div>
);

const SettingsItem = ({ icon: Icon, label, value }: any) => (
  <div className="p-4 flex items-center justify-between hover:bg-neutral-50 dark:hover:bg-neutral-800/30 transition-all cursor-pointer">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 bg-neutral-100 dark:bg-neutral-800 rounded-xl flex items-center justify-center text-neutral-500">
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="font-bold text-sm dark:text-white">{label}</p>
        <p className="text-xs text-neutral-500">{value}</p>
      </div>
    </div>
    <ArrowRight className="w-4 h-4 text-neutral-300" />
  </div>
);

const ArrowRight = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m9 18 6-6-6-6" />
  </svg>
);
