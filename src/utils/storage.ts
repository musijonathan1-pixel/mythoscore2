import { LoreEntry, AIModelConfig, AssistantPersonality, MemoryLog, GeneratedImage, SystemSettings } from '../types';
import { initialLoreEntries, initialAIModels, initialPersonality, initialMemoryLogs, initialGeneratedImages, initialSystemSettings } from '../data/initialData';

const STORAGE_KEY_LORE = 'mythos_lore_entries';
const STORAGE_KEY_MODELS = 'mythos_ai_models';
const STORAGE_KEY_PERSONALITY = 'mythos_personality';
const STORAGE_KEY_MEMORY = 'mythos_memory_logs';
const STORAGE_KEY_IMAGES = 'mythos_generated_images';
const STORAGE_KEY_SETTINGS = 'mythos_system_settings';

// Simple XOR/Base64 obfuscation to simulate E2E Encryption vault for local storage
export function encryptData(data: string, passphrase?: string): string {
  if (!passphrase) return btoa(encodeURIComponent(data));
  let result = '';
  for (let i = 0; i < data.length; i++) {
    const charCode = data.charCodeAt(i) ^ passphrase.charCodeAt(i % passphrase.length);
    result += String.fromCharCode(charCode);
  }
  return 'ENC:' + btoa(encodeURIComponent(result));
}

export function decryptData(cipher: string, passphrase?: string): string {
  try {
    if (!cipher.startsWith('ENC:')) return decodeURIComponent(atob(cipher));
    const raw = decodeURIComponent(atob(cipher.slice(4)));
    if (!passphrase) return raw;
    let result = '';
    for (let i = 0; i < raw.length; i++) {
      const charCode = raw.charCodeAt(i) ^ passphrase.charCodeAt(i % passphrase.length);
      result += String.fromCharCode(charCode);
    }
    return result;
  } catch (e) {
    console.error('Decryption failed, returning fallback');
    return '';
  }
}

export function loadLoreEntries(): LoreEntry[] {
  const data = localStorage.getItem(STORAGE_KEY_LORE);
  if (!data) {
    saveLoreEntries(initialLoreEntries);
    return initialLoreEntries;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    return initialLoreEntries;
  }
}

export function saveLoreEntries(entries: LoreEntry[]) {
  localStorage.setItem(STORAGE_KEY_LORE, JSON.stringify(entries));
}

export function loadAIModels(): AIModelConfig[] {
  const data = localStorage.getItem(STORAGE_KEY_MODELS);
  if (!data) {
    saveAIModels(initialAIModels);
    return initialAIModels;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    return initialAIModels;
  }
}

export function saveAIModels(models: AIModelConfig[]) {
  localStorage.setItem(STORAGE_KEY_MODELS, JSON.stringify(models));
}

export function loadPersonality(): AssistantPersonality {
  const data = localStorage.getItem(STORAGE_KEY_PERSONALITY);
  if (!data) {
    savePersonality(initialPersonality);
    return initialPersonality;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    return initialPersonality;
  }
}

export function savePersonality(personality: AssistantPersonality) {
  localStorage.setItem(STORAGE_KEY_PERSONALITY, JSON.stringify(personality));
}

export function loadMemoryLogs(): MemoryLog[] {
  const data = localStorage.getItem(STORAGE_KEY_MEMORY);
  if (!data) {
    saveMemoryLogs(initialMemoryLogs);
    return initialMemoryLogs;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    return initialMemoryLogs;
  }
}

export function saveMemoryLogs(logs: MemoryLog[]) {
  localStorage.setItem(STORAGE_KEY_MEMORY, JSON.stringify(logs));
}

export function loadGeneratedImages(): GeneratedImage[] {
  const data = localStorage.getItem(STORAGE_KEY_IMAGES);
  if (!data) {
    saveGeneratedImages(initialGeneratedImages);
    return initialGeneratedImages;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    return initialGeneratedImages;
  }
}

export function saveGeneratedImages(images: GeneratedImage[]) {
  localStorage.setItem(STORAGE_KEY_IMAGES, JSON.stringify(images));
}

export function loadSystemSettings(): SystemSettings {
  const data = localStorage.getItem(STORAGE_KEY_SETTINGS);
  if (!data) {
    saveSystemSettings(initialSystemSettings);
    return initialSystemSettings;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    return initialSystemSettings;
  }
}

export function saveSystemSettings(settings: SystemSettings) {
  localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(settings));
}

// Full backup export as JSON bundle
export function exportAllDataBundle() {
  const bundle = {
    version: '2.0.0-mythos-backup',
    timestamp: new Date().toISOString(),
    loreEntries: loadLoreEntries(),
    aiModels: loadAIModels(),
    personality: loadPersonality(),
    memoryLogs: loadMemoryLogs(),
    generatedImages: loadGeneratedImages(),
    systemSettings: loadSystemSettings()
  };
  return JSON.stringify(bundle, null, 2);
}

// Import data bundle
export function importDataBundle(jsonString: string): boolean {
  try {
    const data = JSON.parse(jsonString);
    if (data.loreEntries) saveLoreEntries(data.loreEntries);
    if (data.aiModels) saveAIModels(data.aiModels);
    if (data.personality) savePersonality(data.personality);
    if (data.memoryLogs) saveMemoryLogs(data.memoryLogs);
    if (data.generatedImages) saveGeneratedImages(data.generatedImages);
    if (data.systemSettings) saveSystemSettings(data.systemSettings);
    return true;
  } catch (e) {
    console.error('Error importing data bundle:', e);
    return false;
  }
}
