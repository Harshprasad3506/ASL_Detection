/**
 * Text-to-Speech (TTS) Voice Engine & Speech Synthesis Service.
 * Supports configurable voice selection, rate, pitch, volume, and text queueing.
 */

class SpeechService {
  constructor() {
    this.synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
    this.lastSpokenText = '';
    this.lastSpokenTime = 0;
    this.enabled = true;
    this.rate = 1.0;
    this.pitch = 1.0;
    this.volume = 1.0;
    this.voice = null;
    this.initVoices();
  }

  initVoices() {
    if (!this.synth) return;
    const updateVoices = () => {
      const voices = this.synth.getVoices();
      if (voices.length > 0 && !this.voice) {
        // Default to English voice
        this.voice = voices.find(v => v.lang.startsWith('en')) || voices[0];
      }
    };

    updateVoices();
    if (this.synth.onvoiceschanged !== undefined) {
      this.synth.onvoiceschanged = updateVoices;
    }
  }

  getVoices() {
    if (!this.synth) return [];
    return this.synth.getVoices();
  }

  setVoice(voiceName) {
    const voices = this.getVoices();
    const found = voices.find(v => v.name === voiceName || v.voiceURI === voiceName);
    if (found) this.voice = found;
  }

  setRate(rate) {
    this.rate = Math.max(0.5, Math.min(2.0, rate));
  }

  setPitch(pitch) {
    this.pitch = Math.max(0.5, Math.min(2.0, pitch));
  }

  setVolume(volume) {
    this.volume = Math.max(0.0, Math.min(1.0, volume));
  }

  setEnabled(enabled) {
    this.enabled = enabled;
    if (!enabled && this.synth) {
      this.synth.cancel();
    }
  }

  speak(text, force = false) {
    if (!this.enabled || !this.synth || !text) return;

    // Convert special ASL tokens
    let textToSpeak = text;
    if (text === 'space') textToSpeak = 'Space';
    if (text === 'del') textToSpeak = 'Delete';
    if (text === 'nothing') return; // Silence on background

    const now = Date.now();
    // Debounce duplicate utterances within 1.5 seconds unless forced
    if (!force && textToSpeak === this.lastSpokenText && (now - this.lastSpokenTime) < 1500) {
      return;
    }

    try {
      this.synth.cancel(); // Clear current queue to reduce latency
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      if (this.voice) utterance.voice = this.voice;
      utterance.rate = this.rate;
      utterance.pitch = this.pitch;
      utterance.volume = this.volume;

      this.lastSpokenText = textToSpeak;
      this.lastSpokenTime = now;

      this.synth.speak(utterance);
    } catch (e) {
      console.error('[SpeechService] Synthesis error:', e);
    }
  }

  speakWord(word) {
    if (!word) return;
    this.speak(word, true);
  }

  speakSentence(sentence) {
    if (!sentence) return;
    this.speak(sentence, true);
  }

  stop() {
    if (this.synth) {
      this.synth.cancel();
    }
  }
}

export const speechService = new SpeechService();
export default speechService;
