export type LoreCategory = 
  | 'factions'
  | 'characters'
  | 'magic_cosmology'
  | 'geography'
  | 'timeline'
  | 'quests'
  | 'items_artifacts'
  | 'bestiary'
  | 'glossary'
  | 'thematic_modules'
  | 'character_tree'
  | 'monster_glossary'
  | 'notes';

export interface LoreEntry {
  id: string;
  title: string;
  category: LoreCategory;
  summary: string;
  content: string; // Markdown or detailed text
  tags: string[];
  updatedAt: string;
  isSecret?: boolean;
  linkedIds?: string[]; // IDs of related lore entries
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  text: string;
  timestamp: string;
  audioUrl?: string;
  relatedLoreIds?: string[];
  generatedImageUrl?: string;
  metadata?: {
    modelUsed: string;
    tokenCountEstimated: number;
    tone: string;
    canonChecked?: boolean;
  };
}

export type AIProvider = 'gemini' | 'openai' | 'anthropic' | 'ollama_mcp' | 'custom_api';

export interface AIModelConfig {
  id: string;
  name: string;
  provider: AIProvider;
  status: 'connected' | 'disconnected' | 'connecting' | 'error';
  authType: 'server_default' | 'google_oauth_bridge' | 'api_key' | 'local_endpoint';
  connectedEmail?: string;
  apiKey?: string;
  endpoint?: string;
  modelId: string;
  description: string;
  isDefault: boolean;
  isFreeTier?: boolean;
}

export type AssistantVoiceStyle = 
  | 'concise_copilot'
  | 'mystic_oracle' 
  | 'deep_fantasy_narrator' 
  | 'wise_archmage' 
  | 'tavern_bard' 
  | 'cyberpunk_core' 
  | 'neutral_historian'
  | 'dark_emperor';

export interface AssistantPersonality {
  name: string;
  voiceStyle: AssistantVoiceStyle;
  voicePitch: number; // 0.5 to 2.0
  voiceRate: number; // 0.5 to 2.0
  tone: 'concise_copilot' | 'high_fantasy' | 'dark_gritty' | 'mystic_oracle' | 'cyberpunk_core' | 'neutral_historian' | 'tavern_bard';
  creativity: number; // 0.0 to 1.0 (temperature)
  strictCanonAdherence: boolean;
  autoAdoptLore: boolean;
  customInstructions: string;
}

export interface MemoryLog {
  id: string;
  category: 'canon_rule' | 'user_preference' | 'style_guideline' | 'world_fact';
  ruleText: string;
  source: 'user_taught' | 'auto_inferred' | 'chat_feedback';
  dateAdded: string;
  active: boolean;
  confidence: number; // 1 to 100%
}

export type ImageStyle = 
  | 'concept_art' 
  | 'character_portrait' 
  | 'map_cartography' 
  | 'artifact_render' 
  | 'dark_oil_painting' 
  | 'cinematic_rpg'
  | 'anime_rpg';

export interface GeneratedImage {
  id: string;
  title: string;
  prompt: string;
  enhancedPrompt?: string;
  imageUrl: string;
  loreCategory?: LoreCategory;
  relatedLoreIds: string[];
  createdAt: string;
  style: ImageStyle;
  modelUsed: string;
  aspectRatio: string;
}

export interface IDEConfigExport {
  format: 'mcp_json' | 'vscode_snippet' | 'cursor_rules' | 'markdown_vault';
  fileName: string;
  content: string;
  description: string;
}

export interface CharacterProfile {
  id: string;
  name: string;
  role: string;
  physicalDescription: string; // e.g. "robusto, de tez blanca con cabello negro"
  familyFacts: string[]; // e.g. ["No tenía madre", "Criado por los Elfos"]
  canonicalNotes: string;
}

export interface MonsterProfile {
  id: string;
  officialName: string; // e.g. "Estatuario Caído"
  aliases: string[]; // e.g. ["Estatuario Oscuro", "Golem de Cuarzo"]
  threatLevel: string;
  description: string;
  dropTable: string[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  genre: string;
  lastModified: string;
  loreEntries: LoreEntry[];
  characterProfiles: CharacterProfile[];
  monsterProfiles: MonsterProfile[];
  memoryLogs: MemoryLog[];
  isDefault?: boolean;
}

export interface SystemSettings {
  e2eEncryptionEnabled: boolean;
  encryptionPassphraseSet: boolean;
  realTimeSyncEnabled: boolean;
  activeDevice: 'desktop_local' | 'mobile_sync' | 'multi_device';
  latencyMode: 'ultra_fast_local' | 'deep_reasoning';
  autoSpeakResponses: boolean;
  theme: 'slate_cosmic' | 'obsidian_dark' | 'parchment_gold';
}

export type ViewTab = 'projects_library' | 'chat' | 'image_studio' | 'ide_export' | 'ai_hub' | 'pc_desktop';
