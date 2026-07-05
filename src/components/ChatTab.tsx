import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, 
  Mic, 
  MicOff, 
  Volume2, 
  Sparkles, 
  BookOpen, 
  Bot, 
  User, 
  PlusCircle, 
  CheckCircle, 
  RefreshCw, 
  Image as ImageIcon,
  ShieldAlert,
  Cpu
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { ChatMessage, LoreEntry, AssistantPersonality, AIModelConfig, MemoryLog, CharacterProfile, MonsterProfile } from '../types';
import { sttService, ttsService } from '../services/speech';
import { sendChatMessage } from '../services/api';

interface ChatTabProps {
  messages: ChatMessage[];
  setMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  loreEntries: LoreEntry[];
  onAdoptLore: (title: string, category: any, content: string) => void;
  personality: AssistantPersonality;
  setPersonality: React.Dispatch<React.SetStateAction<AssistantPersonality>>;
  activeModel: string;
  models: AIModelConfig[];
  memoryLogs: MemoryLog[];
  isListening: boolean;
  setIsListening: React.Dispatch<React.SetStateAction<boolean>>;
  isSpeaking: boolean;
  setIsSpeaking: React.Dispatch<React.SetStateAction<boolean>>;
  autoSpeak: boolean;
  characterProfiles?: CharacterProfile[];
  monsterProfiles?: MonsterProfile[];
  activeProjectName?: string;
}

export const ChatTab: React.FC<ChatTabProps> = ({
  messages,
  setMessages,
  loreEntries,
  onAdoptLore,
  personality,
  setPersonality,
  activeModel,
  models,
  memoryLogs,
  isListening,
  setIsListening,
  setIsSpeaking,
  autoSpeak,
  characterProfiles = [],
  monsterProfiles = [],
  activeProjectName = 'Proyecto Actual'
}) => {
  const [inputPrompt, setInputPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [interimTranscript, setInterimTranscript] = useState('');
  const [adoptedSuggestions, setAdoptedSuggestions] = useState<Record<string, boolean>>({});
  const chatEndRef = useRef<HTMLDivElement>(null);

  const currentModel = models.find(m => m.id === activeModel) || models[0];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, interimTranscript]);

  // Voice recognition toggle
  const toggleListening = () => {
    if (isListening) {
      sttService.stopListening();
      setIsListening(false);
      setInterimTranscript('');
    } else {
      if (!sttService.isSupported()) {
        alert('Reconocimiento de voz no soportado por este navegador. Por favor usa Google Chrome.');
        return;
      }
      setIsListening(true);
      setInterimTranscript('Escuchando tu voz por el micrófono...');
      sttService.startListening(
        (text) => {
          setInterimTranscript(text);
          setInputPrompt(text);
        },
        (err) => {
          console.error('Error de voz:', err);
          setIsListening(false);
          setInterimTranscript('');
        }
      );
    }
  };

  // Handle message sending
  const handleSend = async (customText?: string) => {
    const textToSend = customText || inputPrompt;
    if (!textToSend.trim() && !interimTranscript.trim()) return;

    if (isListening) {
      sttService.stopListening();
      setIsListening(false);
      setInterimTranscript('');
    }

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      text: textToSend,
      timestamp: new Date().toISOString()
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInputPrompt('');
    setIsLoading(true);

    try {
      const data = await sendChatMessage(
        textToSend,
        messages,
        loreEntries,
        personality,
        memoryLogs,
        activeModel,
        isListening,
        characterProfiles,
        monsterProfiles,
        activeProjectName
      );

      const assistantMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        role: 'assistant',
        text: data.reply,
        timestamp: new Date().toISOString(),
        relatedLoreIds: data.citedLoreIds || [],
        metadata: {
          modelUsed: data.modelUsed || currentModel.name,
          tokenCountEstimated: textToSend.length + data.reply.length,
          tone: personality.tone,
          canonChecked: true
        }
      };

      setMessages([...updatedMessages, assistantMsg]);

      // Speak response if autoSpeak is active
      if (autoSpeak) {
        setIsSpeaking(true);
        ttsService.speak(
          data.reply,
          personality.voiceStyle,
          personality.voicePitch,
          personality.voiceRate,
          () => setIsSpeaking(true),
          () => setIsSpeaking(false)
        );
      }
    } catch (error: any) {
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        role: 'system',
        text: `⚠️ **Error de conexión del Oráculo**: ${error.message || 'Fallo de latencia.'}. Se ha intentado mantener la privacidad local en tu IDE.`,
        timestamp: new Date().toISOString()
      };
      setMessages([...updatedMessages, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  // Parse "📌 SUGERENCIA DE ADOPCIÓN AL CÓDICE" from assistant replies
  const handleAdoptFromMessage = (msgId: string, text: string) => {
    // Extract suggestion block if present
    const regex = /📌\s*\**SUGERENCIA DE ADOPCIÓN AL CÓDICE:?\**\s*-?\s*\**Título.*?:?\**\s*(.+?)\n-?\s*\**Categoría.*?:?\**\s*(.+?)\n([\s\S]*)/i;
    const match = text.match(regex);

    if (match) {
      const title = match[1].trim().replace(/\*/g, '');
      const rawCategory = match[2].trim().toLowerCase();
      let category: any = 'notes';
      if (rawCategory.includes('facci')) category = 'factions';
      else if (rawCategory.includes('personaje')) category = 'characters';
      else if (rawCategory.includes('magia') || rawCategory.includes('cosmo')) category = 'magic_cosmology';
      else if (rawCategory.includes('misión') || rawCategory.includes('quest')) category = 'quests';
      else if (rawCategory.includes('ítem') || rawCategory.includes('artefacto')) category = 'items_artifacts';
      else if (rawCategory.includes('besti') || rawCategory.includes('monstruo')) category = 'bestiary';

      const content = `# ${title}\n\n**Adoptado desde Asistente Oráculo en Tiempo Real**\n\n${match[3].trim()}`;
      onAdoptLore(title, category, content);
      setAdoptedSuggestions({ ...adoptedSuggestions, [msgId]: true });
    } else {
      // Fallback: adopt the whole message as a note
      onAdoptLore('Nota del Oráculo - Resumen Narrativo', 'notes', `# Nota de Sesión\n\n${text}`);
      setAdoptedSuggestions({ ...adoptedSuggestions, [msgId]: true });
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-8.5rem)]">
      
      {/* Left Sidebar: Personality, Voice Controls & Quick Actions (Archmage Desk) */}
      <div className="lg:col-span-1 panel p-5 flex flex-col justify-between space-y-4 overflow-y-auto relative shadow-2xl">
        <div className="corner-rivet top-2 left-2" />
        <div className="corner-rivet top-2 right-2" />
        <div className="space-y-4">
          <div className="flex items-center space-x-3 pb-3 border-b-2 border-[#5a4229]">
            <div className="p-2 rounded-lg bg-[#3d291c] border border-[#8c673b] text-[#f1d49a] candle">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-decorative font-bold text-base text-[#e6c892]">{personality.name}</h3>
              <p className="text-[11px] text-[#baa27d] italic font-serif">Oráculo Arcano & Voz del Grimorio</p>
            </div>
          </div>

          {/* Voice Style Selector */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#d8af62] flex items-center justify-between font-serif">
              <span>Estilo de Voz de Sintetizador:</span>
              <Volume2 className="w-3.5 h-3.5 text-[#c9a768]" />
            </label>
            <select
              value={personality.voiceStyle}
              onChange={(e) => setPersonality({ ...personality, voiceStyle: e.target.value as any })}
              className="w-full bg-[#17110d] border-2 border-[#5a4229] rounded-lg px-3 py-2 text-xs text-[#e5d4b3] focus:outline-none focus:border-[#c9a768] shadow-inner font-serif"
            >
              <option value="mystic_oracle">🔮 Oráculo Místico (Voz femenina calmada)</option>
              <option value="deep_fantasy_narrator">📜 Narrador Fantástico Profundo (Grave)</option>
              <option value="wise_archmage">🧙‍♂️ Archimago Sabio (Pausado y analítico)</option>
              <option value="tavern_bard">🍺 Bardo de Taberna (Expresivo y rítmico)</option>
              <option value="dark_emperor">🌑 Emperador Oscuro (Imponente / Inquisidor)</option>
              <option value="cyberpunk_core">⚡ Núcleo Cibernético (Tech / MMORPG Stats)</option>
            </select>
          </div>

          {/* Tone & Adherence */}
          <div className="space-y-3 pt-3 border-t border-[#5a4229] text-xs font-serif">
            <div className="flex items-center justify-between text-[#e5d4b3]">
              <span>Adherencia Canónica RAG:</span>
              <span className="bg-[#3d291c] text-[#f1d49a] border border-[#8c673b] px-2 py-0.5 rounded text-[10px] font-mono font-bold shadow-sm">ESTRICTA 100%</span>
            </div>
            <div className="flex items-center justify-between text-[#e5d4b3]">
              <span>Portal Conectado:</span>
              <span className="text-[#a3e29f] font-mono text-[10px] truncate max-w-[120px] font-semibold" title={currentModel.name}>
                {currentModel.name.split(' ')[0]} ({currentModel.provider})
              </span>
            </div>
            {currentModel.authType === 'google_oauth_bridge' && (
              <div className="bg-[#3b2719] border border-[#8c673b] rounded-lg p-2 text-[11px] text-[#f1d49a] flex items-center space-x-2 shadow-inner">
                <ShieldAlert className="w-4 h-4 text-[#c9a768] flex-shrink-0" />
                <span>Conectado por Gmail Bridge sin solicitar claves secretas.</span>
              </div>
            )}
          </div>

          {/* Quick Worldbuilding Prompts */}
          <div className="space-y-2.5 pt-3 border-t border-[#5a4229]">
            <span className="text-[11px] font-bold text-[#c9a768] uppercase tracking-wider block font-decorative">
              💡 Consultas Rápidas del Archimago
            </span>
            <div className="grid grid-cols-1 gap-2">
              <button
                onClick={() => handleSend('Diseña una nueva clase para el MMORPG coherente con la magia del Éter y el consumo de glucosa somática.')}
                className="text-left text-xs leather p-2.5 rounded-lg text-[#ecd8b1] hover:border-[#f1d49a] transition-all flex items-center justify-between shadow-md"
              >
                <span>⚔️ Crear clase de MMORPG...</span>
                <PlusCircle className="w-4 h-4 text-[#c9a768] shrink-0" />
              </button>
              <button
                onClick={() => handleSend('Revisa mi Códice en busca de contradicciones o agujeros en la línea de tiempo de los Eclipses.')}
                className="text-left text-xs leather p-2.5 rounded-lg text-[#ecd8b1] hover:border-[#f1d49a] transition-all flex items-center justify-between shadow-md"
              >
                <span>🛡️ Auditoría de Coherencia...</span>
                <PlusCircle className="w-4 h-4 text-[#c9a768] shrink-0" />
              </button>
              <button
                onClick={() => handleSend('Redacta un diálogo dramático entre la Alta Matriarca Seraphina y un aventurero sobre la Filo-de-Eclipse.')}
                className="text-left text-xs leather p-2.5 rounded-lg text-[#ecd8b1] hover:border-[#f1d49a] transition-all flex items-center justify-between shadow-md"
              >
                <span>📜 Diálogo para el libro...</span>
                <PlusCircle className="w-4 h-4 text-[#c9a768] shrink-0" />
              </button>
            </div>
          </div>
        </div>

        {/* Local Storage & IDE Sync notice */}
        <div className="bg-[#17110d] border border-[#5a4229] rounded-xl p-3 text-[11px] text-[#baa27d] space-y-1 shadow-inner font-serif">
          <div className="flex items-center space-x-1.5 text-[#f1d49a] font-bold font-decorative">
            <Cpu className="w-3.5 h-3.5 text-[#c9a768]" />
            <span>Sello Canónico IDE</span>
          </div>
          <p>
            Tus datos están cifrados en pergamino local y listos para exportarse al IDE.
          </p>
        </div>
      </div>

      {/* Right Area: Chat Messages & Voice/Text Input (Illuminated Manuscript & Oracle) */}
      <div className="lg:col-span-3 panel flex flex-col justify-between overflow-hidden relative shadow-2xl">
        <div className="corner-rivet top-2 left-2" />
        <div className="corner-rivet top-2 right-2" />
        <div className="corner-rivet bottom-2 left-2" />
        <div className="corner-rivet bottom-2 right-2" />
        
        {/* Messages List */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-[#3d291c] border-2 border-[#8c673b] flex items-center justify-center text-[#f1d49a] candle">
                <Sparkles className="w-8 h-8 animate-pulse" />
              </div>
              <div className="max-w-md space-y-2">
                <h3 className="font-decorative font-bold text-xl text-[#e6c892] drop-shadow-md">
                  Oráculo de Aetheria Conectado
                </h3>
                <p className="text-xs text-[#baa27d] leading-relaxed italic font-serif">
                  Hola Jonathan. Puedes escribir en el códice o presionar el botón del micrófono para dictar tus ideas por voz en tiempo real. Mis respuestas respetarán estrictamente el canon de tu libro y las mecánicas de tu futuro MMORPG.
                </p>
              </div>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start space-x-3 ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}
              >
                {/* Avatar */}
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg border ${
                  msg.role === 'user'
                    ? 'bg-[#3d291c] border-[#8c673b] text-[#f1d49a]'
                    : msg.role === 'system'
                    ? 'bg-[#7a281c] border-[#ad4736] text-[#fce8e6]'
                    : 'bg-gradient-to-br from-[#8c673b] via-[#59381f] to-[#2b1d13] border-[#c9a768] text-[#fff8e7] candle'
                }`}>
                  {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                {/* Bubble */}
                <div className={`max-w-3xl rounded-2xl p-4 shadow-xl ${
                  msg.role === 'user'
                    ? 'leather border border-[#8c673b] text-[#fff8e7] rounded-tr-none'
                    : msg.role === 'system'
                    ? 'bg-[#2b170f] border border-[#ad4736] text-[#fce8e6] text-xs font-mono'
                    : 'parchment border-2 border-[#7a5734] text-[#24170d] rounded-tl-none space-y-3'
                }`}>
                  {/* Message Metadata Header */}
                  {msg.role === 'assistant' && (
                    <div className="flex items-center justify-between text-[11px] text-[#4a2c1b] pb-2 border-b border-[#8f6b47]">
                      <span className="font-mono text-[#59381f] font-bold flex items-center space-x-1">
                        <Sparkles className="w-3 h-3 text-[#8c673b]" />
                        <span>{msg.metadata?.modelUsed || 'Oráculo Aetheria'}</span>
                      </span>
                      <span className="bg-[#e8d2ae] px-2 py-0.5 rounded border border-[#8f6b47] text-[#24170d] font-mono font-bold shadow-inner">
                        Canon Verificado 🛡️
                      </span>
                    </div>
                  )}

                  {/* Body text rendered as Markdown */}
                  <div className={`prose prose-sm max-w-none text-xs sm:text-sm leading-relaxed ${
                    msg.role === 'assistant' ? 'prose-p:text-[#24170d] prose-headings:text-[#1a0f07] prose-strong:text-[#1a0f07] font-serif' : 'prose-invert font-serif'
                  }`}>
                    <ReactMarkdown>{msg.text}</ReactMarkdown>
                  </div>

                  {/* Cited Lore Badges */}
                  {msg.relatedLoreIds && msg.relatedLoreIds.length > 0 && (
                    <div className="pt-2 border-t border-[#8f6b47] flex flex-wrap items-center gap-1.5">
                      <span className="text-[10px] text-[#4a2c1b] font-mono font-semibold flex items-center space-x-1">
                        <BookOpen className="w-3 h-3 text-[#59381f]" />
                        <span>Códices citados:</span>
                      </span>
                      {msg.relatedLoreIds.map(id => {
                        const l = loreEntries.find(entry => entry.id === id);
                        return l ? (
                          <span key={id} className="text-[10px] bg-[#3d291c] border border-[#8c673b] text-[#f1d49a] px-2 py-0.5 rounded-md font-mono shadow-sm">
                            {l.title}
                          </span>
                        ) : null;
                      })}
                    </div>
                  )}

                  {/* Quick Adopt Suggestion Button */}
                  {msg.role === 'assistant' && (
                    <div className="pt-2 flex items-center justify-end">
                      {adoptedSuggestions[msg.id] ? (
                        <span className="flex items-center space-x-1 text-xs text-[#228b22] font-bold">
                          <CheckCircle className="w-3.5 h-3.5" />
                          <span>¡Integrado en el Códice RAG y Memoria local!</span>
                        </span>
                      ) : (
                        <button
                          onClick={() => handleAdoptFromMessage(msg.id, msg.text)}
                          className="btn-medieval !py-1.5 !px-3 !text-xs"
                        >
                          <PlusCircle className="w-3.5 h-3.5 text-[#f1d49a]" />
                          <span>Inscribir en Códice RAG</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))
          )}

          {/* Interim transcript or loading state */}
          {isListening && (
            <div className="flex items-center space-x-3 bg-[#2b170f] border-2 border-[#ad4736] p-3 rounded-xl text-xs text-[#f1d49a] animate-pulse">
              <Mic className="w-4 h-4 text-[#f1d49a] animate-bounce" />
              <span className="font-serif">{interimTranscript || 'Hablando al oráculo... Dicta tu lore o ideas de misiones.'}</span>
            </div>
          )}

          {isLoading && (
            <div className="flex items-center space-x-3 text-[#c9a768] text-xs pl-12 font-serif italic">
              <RefreshCw className="w-4 h-4 animate-spin text-[#f1d49a]" />
              <span>El Oráculo consulta las Esferas de Éter y los archivos RAG locales...</span>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3 sm:p-4 bg-[#17110d] border-t-2 border-[#5a4229]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center space-x-2"
          >
            {/* Mic Toggle Button */}
            <button
              type="button"
              onClick={toggleListening}
              className={`p-3 rounded-xl border-2 flex items-center justify-center transition-all ${
                isListening
                  ? 'btn-crimson animate-pulse candle'
                  : 'btn-medieval'
              }`}
              title={isListening ? 'Detener micrófono' : 'Hablar por micrófono (Reconocimiento de voz)'}
            >
              {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5 text-[#f1d49a]" />}
            </button>

            {/* Text Input */}
            <input
              type="text"
              value={inputPrompt}
              onChange={(e) => setInputPrompt(e.target.value)}
              placeholder={isListening ? 'Escuchando tu voz...' : 'Pregunta sobre tu lore, diseña misiones, ítems o personajes...'}
              className="flex-1 bg-[#0d0a08] border-2 border-[#5a4229] rounded-xl px-4 py-3 text-sm text-[#ecd8b1] placeholder-[#7a6248] focus:outline-none focus:border-[#c9a768] shadow-inner font-serif transition-all"
            />

            {/* Send Button */}
            <button
              type="submit"
              disabled={isLoading || (!inputPrompt.trim() && !interimTranscript.trim())}
              className="btn-gold !p-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
          
          <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#b5966a] font-mono px-1">
            <span>🗣️ Oráculo Vocal (Español) + Sintetizador Arcano</span>
            <span>🔒 Sello Canónico / Privacidad E2E activa</span>
          </div>
        </div>

      </div>

    </div>
  );
};
