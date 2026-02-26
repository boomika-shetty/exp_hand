import React, { useState } from 'react';
import { useApp, SignLanguage, TargetLanguage } from '../context/AppContext';
import { User, Heart, Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export const ProfileSetup: React.FC = () => {
  const { addProfile } = useApp();
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState<'male' | 'female' | 'other'>('male');
  const [signLanguage, setSignLanguage] = useState<SignLanguage>('ASL');
  const [targetLanguage, setTargetLanguage] = useState<TargetLanguage>('English');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && age) {
      addProfile({
        name,
        age: parseInt(age),
        gender,
        signLanguage,
        targetLanguage,
        parentalControlEnabled: parseInt(age) < 18,
        parentalPin: '0000' // Default PIN
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-950 p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white dark:bg-neutral-900 rounded-3xl shadow-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800"
      >
        <div className="p-8">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center">
              <User className="w-10 h-10 text-indigo-600 dark:text-indigo-400" />
            </div>
          </div>
          
          <h1 className="text-3xl font-bold text-center text-neutral-900 dark:text-white mb-2">Welcome!</h1>
          <p className="text-center text-neutral-500 dark:text-neutral-400 mb-8">Let's set up your profile to personalize your experience.</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">What's your name?</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-neutral-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">Age</label>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-neutral-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  placeholder="Your age"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">Gender</label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value as any)}
                  className="w-full px-4 py-3 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-neutral-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">Sign Language Preference</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setSignLanguage('ASL')}
                  className={cn(
                    "px-4 py-3 rounded-xl border font-medium transition-all",
                    signLanguage === 'ASL' 
                      ? "bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-500/30" 
                      : "bg-neutral-50 dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 hover:border-indigo-500"
                  )}
                >
                  ASL (American)
                </button>
                <button
                  type="button"
                  onClick={() => setSignLanguage('ISL')}
                  className={cn(
                    "px-4 py-3 rounded-xl border font-medium transition-all",
                    signLanguage === 'ISL' 
                      ? "bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-500/30" 
                      : "bg-neutral-50 dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 hover:border-indigo-500"
                  )}
                >
                  ISL (Indian)
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Get Started <ArrowRight className="w-5 h-5" />
            </button>
          </form>
        </div>
        
        <div className="bg-neutral-50 dark:bg-neutral-800/50 p-4 flex justify-center gap-4 text-xs text-neutral-400">
          <span className="flex items-center gap-1"><Heart className="w-3 h-3" /> Accessible</span>
          <span className="flex items-center gap-1"><Sparkles className="w-3 h-3" /> Smart Tech</span>
        </div>
      </motion.div>
    </div>
  );
};
