import { useState, useCallback, useEffect } from 'react';
import { TargetLanguage } from '../context/AppContext';

export const useSpeech = (mode: 'child' | 'adult', gender: 'male' | 'female' | 'other', targetLanguage: TargetLanguage = 'English') => {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    const updateVoices = () => {
      setVoices(window.speechSynthesis.getVoices());
    };
    window.speechSynthesis.onvoiceschanged = updateVoices;
    updateVoices();
  }, []);

  const speak = useCallback((text: string) => {
    if (!window.speechSynthesis) return;

    // Cancel any ongoing speech for better responsiveness
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Map target language to BCP 47 tags
    const langMap: Record<TargetLanguage, string> = {
      'English': 'en'
    };

    const targetLang = langMap[targetLanguage];
    utterance.lang = targetLang;

    // Find best voice matching language and gender
    const selectedVoice = voices.find(v => {
      const name = v.name.toLowerCase();
      const lang = v.lang.toLowerCase();
      
      if (!lang.startsWith(targetLang)) return false;

      const isFemaleVoice = name.includes('female') || name.includes('samantha') || name.includes('victoria') || name.includes('zira') || name.includes('google uk english female') || name.includes('hi-in-x-hie-local');
      const isMaleVoice = name.includes('male') || name.includes('daniel') || name.includes('alex') || name.includes('david') || name.includes('google uk english male') || name.includes('hi-in-x-hid-local');

      if (gender === 'female') return isFemaleVoice;
      if (gender === 'male') return isMaleVoice;
      
      return true;
    }) || voices.find(v => v.lang.startsWith(targetLang)) || voices[0];

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    // Adjust pitch/rate based on mode
    if (mode === 'child') {
      utterance.pitch = 1.3;
      utterance.rate = 0.9;
    } else {
      utterance.pitch = 1.0;
      utterance.rate = 1.0;
    }

    window.speechSynthesis.speak(utterance);
  }, [voices, mode, gender, targetLanguage]);

  return { speak, voices };
};
