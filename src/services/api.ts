import { LoreEntry, MemoryLog, AssistantPersonality, CharacterProfile, MonsterProfile } from '../types';

export async function sendChatMessage(
  prompt: string,
  history: any[],
  loreContext: LoreEntry[],
  personality: AssistantPersonality,
  memoryLogs: MemoryLog[],
  activeModel: string,
  isAudioInput: boolean = false,
  characterProfiles: CharacterProfile[] = [],
  monsterProfiles: MonsterProfile[] = [],
  activeProjectName: string = 'Proyecto Actual'
) {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      prompt,
      history,
      loreContext,
      personality,
      memoryLogs,
      activeModel,
      isAudioInput,
      characterProfiles,
      monsterProfiles,
      activeProjectName
    })
  });
  if (!response.ok) {
    throw new Error('Error al conectar con el motor del Oráculo');
  }
  return response.json();
}

export async function generateLoreImage(
  prompt: string,
  style: string,
  loreContextIds: string[],
  loreEntries: LoreEntry[],
  modelId: string,
  characterProfiles: CharacterProfile[] = []
) {
  const response = await fetch('/api/generate-image', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      prompt,
      style,
      loreContextIds,
      loreEntries,
      modelId,
      characterProfiles
    })
  });
  if (!response.ok) {
    throw new Error('Error al generar ilustración del códice');
  }
  return response.json();
}

export async function analyzeLoreCodex(
  loreEntries: LoreEntry[],
  task: 'consistency' | 'expand' | 'quest_generate' | 'summarize',
  targetLoreId?: string
) {
  const response = await fetch('/api/analyze-lore', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      loreEntries,
      task,
      targetLoreId
    })
  });
  if (!response.ok) {
    throw new Error('Error en el analizador de coherencia de lore');
  }
  return response.json();
}

export async function exportIDEConfiguration(
  loreEntries: LoreEntry[],
  memoryLogs: MemoryLog[],
  format: 'mcp_json' | 'cursor_rules' | 'markdown_vault'
) {
  const response = await fetch('/api/export-mcp', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      loreEntries,
      memoryLogs,
      format
    })
  });
  if (!response.ok) {
    throw new Error('Error al generar configuración MCP');
  }
  return response.json();
}
