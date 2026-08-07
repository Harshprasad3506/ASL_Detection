import React, { createContext, useContext, useState, useRef, useEffect, useCallback } from 'react';
import speechService from '../services/speechService';

const WordFormationContext = createContext();

export const WordFormationProvider = ({ children }) => {
  const [currentLetter, setCurrentLetter] = useState('');
  const [currentWord, setCurrentWord] = useState('');
  const [wordHistory, setWordHistory] = useState([]);
  const [autoCompleteEnabled, setAutoCompleteEnabled] = useState(true);
  const [pauseDurationMs, setPauseDurationMs] = useState(1500);

  const lastAddedLetterRef = useRef('');
  const lastLetterTimeRef = useRef(0);
  const pauseTimerRef = useRef(null);

  // Add detected letter to current word buffer
  const processPrediction = useCallback((label, confidence = 1.0, threshold = 0.40) => {
    if (!label || label === 'nothing' || confidence < threshold) return;

    const now = Date.now();

    // Handle Special Tokens
    if (label === 'del') {
      backspace();
      return;
    }

    if (label === 'space') {
      completeCurrentWord();
      return;
    }

    // Debounce exact same consecutive letter within 800ms
    if (label === lastAddedLetterRef.current && (now - lastLetterTimeRef.current) < 800) {
      return;
    }

    setCurrentLetter(label);
    setCurrentWord((prev) => prev + label);

    lastAddedLetterRef.current = label;
    lastLetterTimeRef.current = now;

    // Reset Pause Auto-Complete Timer
    if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
    if (autoCompleteEnabled) {
      pauseTimerRef.current = setTimeout(() => {
        completeCurrentWord();
      }, pauseDurationMs);
    }
  }, [autoCompleteEnabled, pauseDurationMs]);

  // Complete current word and add to history sentence
  const completeCurrentWord = useCallback(() => {
    setCurrentWord((prevWord) => {
      if (!prevWord.trim()) return '';
      const trimmed = prevWord.trim();
      setWordHistory((prevHist) => [...prevHist, trimmed]);
      speechService.speakWord(trimmed);
      return '';
    });
    setCurrentLetter('');
    lastAddedLetterRef.current = '';
  }, []);

  const backspace = useCallback(() => {
    setCurrentWord((prev) => prev.slice(0, -1));
  }, []);

  const clearCurrentWord = useCallback(() => {
    setCurrentWord('');
    setCurrentLetter('');
    lastAddedLetterRef.current = '';
    if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
  }, []);

  const clearAllHistory = useCallback(() => {
    setCurrentWord('');
    setCurrentLetter('');
    setWordHistory([]);
    lastAddedLetterRef.current = '';
    if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
  }, []);

  const getFullSentence = useCallback(() => {
    const historyText = wordHistory.join(' ');
    return currentWord ? (historyText ? `${historyText} ${currentWord}` : currentWord) : historyText;
  }, [wordHistory, currentWord]);

  const copyToClipboard = useCallback(async () => {
    const text = getFullSentence();
    if (!text) return false;
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      console.error('[WordFormation] Clipboard copy error:', e);
      return false;
    }
  }, [getFullSentence]);

  const downloadTextFile = useCallback(() => {
    const text = getFullSentence();
    if (!text) return;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `asl_translated_sentence_${Date.now()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [getFullSentence]);

  useEffect(() => {
    return () => {
      if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
    };
  }, []);

  return (
    <WordFormationContext.Provider
      value={{
        currentLetter,
        currentWord,
        wordHistory,
        fullSentence: getFullSentence(),
        processPrediction,
        completeCurrentWord,
        backspace,
        clearCurrentWord,
        clearAllHistory,
        copyToClipboard,
        downloadTextFile,
        autoCompleteEnabled,
        setAutoCompleteEnabled,
        pauseDurationMs,
        setPauseDurationMs,
      }}
    >
      {children}
    </WordFormationContext.Provider>
  );
};

export const useWordFormation = () => useContext(WordFormationContext);
