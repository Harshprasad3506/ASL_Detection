import React, { createContext, useContext, useState, useEffect } from 'react';
import speechService from '../services/speechService';
import apiService from '../services/api';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Theme state: 'dark' | 'light' | 'high-contrast'
  const [theme, setTheme] = useState(() => localStorage.getItem('asl_theme') || 'dark');
  
  // Backend connection state
  const [backendUrl, setBackendUrl] = useState(() => localStorage.getItem('asl_backend_url') || 'http://localhost:8000/api/v1');
  const [backendStatus, setBackendStatus] = useState({ isOnline: false, info: null });
  
  // Settings & Thresholds
  const [confidenceThreshold, setConfidenceThreshold] = useState(0.40);
  const [animationSpeed, setAnimationSpeed] = useState(1.0);
  const [fpsLimit, setFpsLimit] = useState(10);
  
  // TTS Settings (Feature 2)
  const [ttsEnabled, setTtsEnabled] = useState(true);
  const [ttsSpeed, setTtsSpeed] = useState(1.0);
  const [ttsPitch, setTtsPitch] = useState(1.0);
  const [ttsVolume, setTtsVolume] = useState(1.0);
  const [selectedVoice, setSelectedVoice] = useState('');
  const [autoSpeak, setAutoSpeak] = useState(true);

  // History & Analytics Statistics (Feature 7 & 8)
  const [history, setHistory] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [sessionStartTime] = useState(Date.now());
  const [totalPredictionsCount, setTotalPredictionsCount] = useState(0);
  const [wordsFormedCount, setWordsFormedCount] = useState(0);
  const [letterFrequencyMap, setLetterFrequencyMap] = useState({});

  // Apply theme to HTML root element
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark', 'light', 'high-contrast');
    if (theme === 'dark') {
      root.classList.add('dark');
    } else if (theme === 'high-contrast') {
      root.classList.add('dark', 'high-contrast');
    } else {
      root.classList.add('light');
    }
    localStorage.setItem('asl_theme', theme);
  }, [theme]);

  // Update TTS parameters
  useEffect(() => {
    speechService.setEnabled(ttsEnabled);
    speechService.setRate(ttsSpeed);
    speechService.setPitch(ttsPitch);
    speechService.setVolume(ttsVolume);
    if (selectedVoice) {
      speechService.setVoice(selectedVoice);
    }
  }, [ttsEnabled, ttsSpeed, ttsPitch, ttsVolume, selectedVoice]);

  // Periodic Backend Health Check - poll every 5 seconds
  useEffect(() => {
    let isMounted = true;

    const checkStatus = async () => {
      try {
        const res = await apiService.checkHealth();
        if (isMounted) {
          setBackendStatus({ isOnline: true, info: res });
        }
      } catch (err) {
        if (isMounted) {
          setBackendStatus({ isOnline: false, info: null });
        }
      }
    };

    checkStatus();
    const interval = setInterval(checkStatus, 5000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, [backendUrl]);

  const addPredictionToHistory = (item) => {
    if (!item || !item.label || item.label === 'nothing') return;

    const newItem = {
      id: Date.now() + Math.random().toString(36).substr(2, 4),
      timestamp: new Date().toLocaleTimeString(),
      date: new Date().toLocaleDateString(),
      label: item.label,
      confidence: item.confidence || 0,
      confidencePercentage: item.confidencePercentage || `${((item.confidence || 0) * 100).toFixed(1)}%`,
      source: item.source || 'Live Camera',
      inferenceTimeMs: item.inferenceTimeMs || 0,
    };

    setHistory((prev) => [newItem, ...prev.slice(0, 199)]); // keep last 200
    setTotalPredictionsCount((prev) => prev + 1);

    // Update Analytics Frequency Map
    const uppercaseLabel = item.label.toUpperCase();
    setLetterFrequencyMap((prev) => ({
      ...prev,
      [uppercaseLabel]: (prev[uppercaseLabel] || 0) + 1,
    }));

    if (ttsEnabled && autoSpeak) {
      speechService.speak(item.label);
    }
  };

  const toggleFavorite = (item) => {
    setFavorites((prev) => {
      const exists = prev.some((f) => f.id === item.id);
      if (exists) {
        return prev.filter((f) => f.id !== item.id);
      }
      return [item, ...prev];
    });
  };

  const deleteHistoryItem = (id) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const incrementWordsFormed = () => {
    setWordsFormedCount((prev) => prev + 1);
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        setTheme,
        backendUrl,
        setBackendUrl: (url) => {
          localStorage.setItem('asl_backend_url', url);
          setBackendUrl(url);
        },
        backendStatus,
        confidenceThreshold,
        setConfidenceThreshold,
        animationSpeed,
        setAnimationSpeed,
        fpsLimit,
        setFpsLimit,

        // TTS
        ttsEnabled,
        setTtsEnabled,
        ttsSpeed,
        setTtsSpeed,
        ttsPitch,
        setTtsPitch,
        ttsVolume,
        setTtsVolume,
        selectedVoice,
        setSelectedVoice,
        autoSpeak,
        setAutoSpeak,

        // Analytics & History
        history,
        addPredictionToHistory,
        deleteHistoryItem,
        favorites,
        toggleFavorite,
        clearHistory,
        sessionStartTime,
        totalPredictionsCount,
        wordsFormedCount,
        incrementWordsFormed,
        letterFrequencyMap,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
