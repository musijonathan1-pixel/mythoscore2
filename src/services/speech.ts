import { AssistantVoiceStyle } from '../types';

// Speech-to-Text (Microphone Recognition)
export class SpeechRecognitionService {
  private recognition: any = null;
  private isListening: boolean = false;
  private onResultCallback?: (text: string) => void;
  private onErrorCallback?: (err: string) => void;

  constructor() {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = true;
      this.recognition.interimResults = true;
      this.recognition.lang = 'es-ES'; // Spanish default for user

      this.recognition.onresult = (event: any) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        if (this.onResultCallback) {
          this.onResultCallback(transcript);
        }
      };

      this.recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        if (this.onErrorCallback) {
          this.onErrorCallback(event.error);
        }
      };

      this.recognition.onend = () => {
        this.isListening = false;
      };
    }
  }

  public isSupported(): boolean {
    return !!this.recognition;
  }

  public startListening(onResult: (text: string) => void, onError?: (err: string) => void) {
    if (!this.recognition) {
      if (onError) onError('Reconocimiento de voz no soportado por tu navegador. Intenta abrir en una nueva pestaña o Chrome.');
      return;
    }
    try {
      this.onResultCallback = onResult;
      this.onErrorCallback = onError;
      this.recognition.start();
      this.isListening = true;
    } catch (e: any) {
      console.warn('Recognition start warning:', e);
    }
  }

  public stopListening() {
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
        this.isListening = false;
      } catch (e) {
        // ignore
      }
    }
  }

  public getIsListening(): boolean {
    return this.isListening;
  }
}

// Text-to-Speech (Voice Synthesis with Custom RPG Tone and Pitch)
export class SpeechSynthesisService {
  private synth: SpeechSynthesis | null = null;
  private voices: SpeechSynthesisVoice[] = [];

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
      this.loadVoices();
      if (this.synth.onvoiceschanged !== undefined) {
        this.synth.onvoiceschanged = () => this.loadVoices();
      }
    }
  }

  private loadVoices() {
    if (this.synth) {
      this.voices = this.synth.getVoices();
    }
  }

  public speak(
    text: string,
    voiceStyle: AssistantVoiceStyle,
    pitch: number = 1.0,
    rate: number = 1.0,
    onStart?: () => void,
    onEnd?: () => void
  ) {
    if (!this.synth) return;

    // Stop any current speech
    this.synth.cancel();

    // Remove markdown symbols for cleaner vocalization
    const cleanText = text
      .replace(/[*#_`~\[\]]/g, '')
      .replace(/📌/g, '')
      .replace(/===/g, '')
      .replace(/---/g, '')
      .trim();

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.pitch = pitch;
    utterance.rate = rate;

    // Try to find an appropriate Spanish voice or fallback to default
    const spanishVoices = this.voices.filter(v => v.lang.startsWith('es') || v.lang.includes('ES') || v.lang.includes('MX'));
    const englishVoices = this.voices.filter(v => v.lang.startsWith('en'));

    if (spanishVoices.length > 0) {
      // Pick based on style if multiple voices exist
      if (voiceStyle === 'deep_fantasy_narrator' || voiceStyle === 'dark_emperor') {
        const maleVoice = spanishVoices.find(v => v.name.toLowerCase().includes('male') || v.name.toLowerCase().includes('pablo') || v.name.toLowerCase().includes('jorge'));
        utterance.voice = maleVoice || spanishVoices[0];
        utterance.pitch = Math.max(0.6, pitch * 0.85); // Deeper
      } else if (voiceStyle === 'mystic_oracle' || voiceStyle === 'wise_archmage') {
        const femaleVoice = spanishVoices.find(v => v.name.toLowerCase().includes('female') || v.name.toLowerCase().includes('helena') || v.name.toLowerCase().includes('laura') || v.name.toLowerCase().includes('monica'));
        utterance.voice = femaleVoice || spanishVoices[0];
      } else {
        utterance.voice = spanishVoices[0];
      }
    } else if (this.voices.length > 0) {
      utterance.voice = this.voices[0];
    }

    if (onStart) utterance.onstart = onStart;
    if (onEnd) {
      utterance.onend = onEnd;
      utterance.onerror = () => onEnd();
    }

    this.synth.speak(utterance);
  }

  public stop() {
    if (this.synth) {
      this.synth.cancel();
    }
  }

  public isSpeaking(): boolean {
    return this.synth ? this.synth.speaking : false;
  }
}

export const sttService = new SpeechRecognitionService();
export const ttsService = new SpeechSynthesisService();
