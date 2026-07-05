import React from 'react';
import { 
  Sparkles, 
  BookOpen, 
  FolderGit2,
  Library,
  Image as ImageIcon, 
  BrainCircuit, 
  Cpu, 
  Code2, 
  Mic, 
  Volume2, 
  VolumeX, 
  ShieldCheck, 
  Smartphone, 
  Settings,
  Zap,
  Flame,
  Scroll,
  Feather,
  Monitor
} from 'lucide-react';
import { ViewTab, AIModelConfig, SystemSettings } from '../types';

interface NavbarProps {
  activeTab: ViewTab;
  setActiveTab: (tab: ViewTab) => void;
  activeModel: string;
  models: AIModelConfig[];
  settings: SystemSettings;
  isSpeaking: boolean;
  onToggleSpeech: () => void;
  onOpenSettings: () => void;
  onQuickVoiceAsk: () => void;
  isListening: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  activeModel,
  models,
  settings,
  isSpeaking,
  onToggleSpeech,
  onOpenSettings,
  onQuickVoiceAsk,
  isListening
}) => {
  const currentModelObj = models.find(m => m.id === activeModel) || models[0];

  return (
    <header className="navbar sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Branding */}
          <div className="flex items-center space-x-3.5 cursor-pointer group" onClick={() => setActiveTab('chat')}>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#59381f] via-[#3d291c] to-[#1a110b] p-0.5 flex items-center justify-center border-2 border-[#c9a768] shadow-lg candle group-hover:scale-105 transition-all">
              <div className="w-full h-full bg-[#17110d] rounded-[9px] flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-[#8d3526]/20 to-transparent pointer-events-none" />
                <Feather className="w-6 h-6 text-[#f1d49a] animate-pulse drop-shadow-[0_0_8px_rgba(241,212,154,0.6)]" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="font-decorative font-bold text-xl text-[#e6c892] tracking-wider drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
                  MythosCore
                </h1>
                <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded bg-[#3b2719] border border-[#8c673b] text-[#f1d49a] font-mono shadow-inner">
                  Grimorio IV
                </span>
              </div>
              <p className="text-xs text-[#b5966a] italic hidden sm:block font-serif">
                LoreWeaver & Oráculo de Archimagos
              </p>
            </div>
          </div>

          {/* Navigation Tabs (Bookshelf Spines) */}
          <nav className="hidden md:flex items-center space-x-1.5 bg-[#17110d]/90 p-1.5 rounded-xl border-2 border-[#5a4229] shadow-inner">
            <button
              onClick={() => setActiveTab('projects_library')}
              className={`grimoire-tab ${activeTab === 'projects_library' ? 'active' : ''}`}
            >
              <Scroll className="w-4 h-4 text-[#c9a768]" />
              <span>Biblioteca & Módulos</span>
            </button>

            <button
              onClick={() => setActiveTab('chat')}
              className={`grimoire-tab ${activeTab === 'chat' ? 'active' : ''}`}
            >
              <Flame className="w-4 h-4 text-[#f1d49a]" />
              <span>Oráculo & Voz</span>
            </button>

            <button
              onClick={() => setActiveTab('image_studio')}
              className={`grimoire-tab ${activeTab === 'image_studio' ? 'active' : ''}`}
            >
              <ImageIcon className="w-4 h-4 text-[#c9a768]" />
              <span>Estudio Visual</span>
            </button>

            <button
              onClick={() => setActiveTab('ai_hub')}
              className={`grimoire-tab ${activeTab === 'ai_hub' ? 'active' : ''}`}
            >
              <Cpu className="w-4 h-4 text-[#c9a768]" />
              <span>Hub IA & Gmail</span>
            </button>

            <button
              onClick={() => setActiveTab('ide_export')}
              className={`grimoire-tab ${activeTab === 'ide_export' ? 'active' : ''}`}
            >
              <Code2 className="w-4 h-4 text-[#c9a768]" />
              <span>MCP IDE & Códice</span>
            </button>

            <button
              onClick={() => setActiveTab('pc_desktop')}
              className={`grimoire-tab ${activeTab === 'pc_desktop' ? 'active !bg-[#3d1c15] !border-[#f1d49a]' : ''}`}
            >
              <Monitor className="w-4 h-4 text-[#f1d49a] candle animate-pulse" />
              <span>Escritorio PC & Git</span>
            </button>
          </nav>

          {/* Right Status Indicators & Quick Controls */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* Active AI Bridge Badge */}
            <div 
              onClick={() => setActiveTab('ai_hub')}
              className="hidden lg:flex items-center space-x-2 bg-[#211710] border border-[#70502f] px-3 py-1.5 rounded-lg cursor-pointer hover:border-[#c9a768] transition-all text-xs shadow-md"
              title={`Modelo mágico activo: ${currentModelObj?.name}`}
            >
              <span className="gem-indicator gem-gold animate-pulse" />
              <span className="text-[#e5d4b3] font-mono truncate max-w-[130px] font-semibold">
                {currentModelObj?.name?.split('(')[0] || 'Grimorio Core'}
              </span>
              {currentModelObj?.authType === 'google_oauth_bridge' && (
                <span className="text-[10px] bg-[#3d291c] text-[#f1d49a] px-1.5 py-0.5 rounded font-mono border border-[#8c673b]">
                  Portal Gmail
                </span>
              )}
            </div>

            {/* Quick Mic Action */}
            <button
              onClick={onQuickVoiceAsk}
              title="Escucha mágica en vivo (Oráculo de voz)"
              className={`p-2.5 rounded-xl border-2 transition-all ${
                isListening
                  ? 'btn-crimson animate-bounce candle'
                  : 'btn-medieval hover:border-[#f1d49a]'
              }`}
            >
              <Mic className="w-4 h-4 text-[#f1d49a]" />
            </button>

            {/* TTS Mute/Unmute */}
            <button
              onClick={onToggleSpeech}
              title={settings.autoSpeakResponses ? 'Voz del Oráculo activada' : 'Voz del Oráculo silenciada'}
              className={`p-2.5 rounded-xl border-2 transition-all ${
                isSpeaking
                  ? 'btn-gold animate-pulse candle'
                  : settings.autoSpeakResponses
                  ? 'btn-medieval border-[#8c673b]'
                  : 'bg-[#17110d] border-[#3d291c] text-[#7a6248] hover:text-[#b5966a]'
              }`}
            >
              {settings.autoSpeakResponses ? <Volume2 className="w-4 h-4 text-[#f1d49a]" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Privacy & Sync status */}
            <div className="hidden sm:flex items-center space-x-2 bg-[#17110d] px-2.5 py-1.5 rounded-lg border border-[#5a4229] text-[11px] text-[#b5966a]">
              <span title="Sello Canónico y Cifrado Arcano Activo"><ShieldCheck className="w-3.5 h-3.5 text-[#5e8f5a]" /></span>
              <span title="Sincronización con Escritorio del Archimago"><Smartphone className="w-3.5 h-3.5 text-[#c9a768]" /></span>
              <span title="Energía Etérea Inmediata"><Zap className="w-3.5 h-3.5 text-[#f1d49a]" /></span>
            </div>

            {/* Settings Modal */}
            <button
              onClick={onOpenSettings}
              className="btn-medieval p-2.5"
              title="Configuración de Pergaminos, Cifrado y Artefactos"
            >
              <Settings className="w-4 h-4 text-[#c9a768]" />
            </button>

          </div>

        </div>
      </div>

      {/* Mobile Bottom Navigation Bar (Medieval Plaque) */}
      <div className="md:hidden flex items-center justify-around bg-[#17110d] border-t-2 border-[#70502f] py-2 px-1 shadow-2xl">
        <button onClick={() => setActiveTab('projects_library')} className={`flex flex-col items-center space-y-1 text-[10px] ${activeTab === 'projects_library' ? 'text-[#f1d49a] font-bold' : 'text-[#8f6b47]'}`}>
          <Scroll className="w-4 h-4" />
          <span>Biblioteca</span>
        </button>
        <button onClick={() => setActiveTab('chat')} className={`flex flex-col items-center space-y-1 text-[10px] ${activeTab === 'chat' ? 'text-[#f1d49a] font-bold' : 'text-[#8f6b47]'}`}>
          <Flame className="w-4 h-4" />
          <span>Oráculo</span>
        </button>
        <button onClick={() => setActiveTab('image_studio')} className={`flex flex-col items-center space-y-1 text-[10px] ${activeTab === 'image_studio' ? 'text-[#f1d49a] font-bold' : 'text-[#8f6b47]'}`}>
          <ImageIcon className="w-4 h-4" />
          <span>Imágenes</span>
        </button>
        <button onClick={() => setActiveTab('ai_hub')} className={`flex flex-col items-center space-y-1 text-[10px] ${activeTab === 'ai_hub' ? 'text-[#f1d49a] font-bold' : 'text-[#8f6b47]'}`}>
          <Cpu className="w-4 h-4" />
          <span>Hub IA</span>
        </button>
        <button onClick={() => setActiveTab('ide_export')} className={`flex flex-col items-center space-y-1 text-[10px] ${activeTab === 'ide_export' ? 'text-[#f1d49a] font-bold' : 'text-[#8f6b47]'}`}>
          <Code2 className="w-4 h-4" />
          <span>Códice</span>
        </button>
        <button onClick={() => setActiveTab('pc_desktop')} className={`flex flex-col items-center space-y-1 text-[10px] ${activeTab === 'pc_desktop' ? 'text-[#f1d49a] font-bold' : 'text-[#8f6b47]'}`}>
          <Monitor className="w-4 h-4 text-[#f1d49a] animate-pulse" />
          <span>PC & Git</span>
        </button>
      </div>
    </header>
  );
};

