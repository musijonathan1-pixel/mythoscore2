import React, { useState, useEffect } from 'react';
import { 
  ViewTab, 
  LoreEntry, 
  AIModelConfig, 
  AssistantPersonality, 
  MemoryLog, 
  GeneratedImage, 
  SystemSettings, 
  ChatMessage,
  Project
} from './types';
import { 
  loadLoreEntries, saveLoreEntries,
  loadAIModels, saveAIModels,
  loadPersonality, savePersonality,
  loadMemoryLogs, saveMemoryLogs,
  loadGeneratedImages, saveGeneratedImages,
  loadSystemSettings, saveSystemSettings
} from './utils/storage';
import { initialProjects } from './data/initialData';
import { Navbar } from './components/Navbar';
import { ChatTab } from './components/ChatTab';
import { ImageStudioTab } from './components/ImageStudioTab';
import { AIHubTab } from './components/AIHubTab';
import { IDEExportTab } from './components/IDEExportTab';
import { ProjectsLibraryTab } from './components/ProjectsLibraryTab';
import { DesktopPCSuiteTab } from './components/DesktopPCSuiteTab';
import { SettingsModal } from './components/SettingsModal';
import { sttService, ttsService } from './services/speech';

export default function App() {
  // Navigation & UI state
  const [activeTab, setActiveTab] = useState<ViewTab>('projects_library');
  const [showSettingsModal, setShowSettingsModal] = useState<boolean>(false);

  // Projects state
  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('aetheria_projects');
    return saved ? JSON.parse(saved) : initialProjects;
  });
  const [activeProjectId, setActiveProjectId] = useState<string>(() => {
    return initialProjects[0]?.id || 'proj-1';
  });

  const activeProject = projects.find(p => p.id === activeProjectId) || projects[0] || initialProjects[0];

  useEffect(() => {
    localStorage.setItem('aetheria_projects', JSON.stringify(projects));
  }, [projects]);

  // Persistent storage state
  const [loreEntries, setLoreEntries] = useState<LoreEntry[]>(() => activeProject?.loreEntries || loadLoreEntries());
  const [models, setModels] = useState<AIModelConfig[]>(loadAIModels);
  const [activeModel, setActiveModel] = useState<string>(() => {
    const defaultModel = loadAIModels().find(m => m.isDefault);
    return defaultModel ? defaultModel.id : 'model-gemini-flash';
  });
  const [personality, setPersonality] = useState<AssistantPersonality>(loadPersonality);
  const [memoryLogs, setMemoryLogs] = useState<MemoryLog[]>(loadMemoryLogs);
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>(loadGeneratedImages);
  const [settings, setSettings] = useState<SystemSettings>(loadSystemSettings);

  // Live session chat feed
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  // Sync to local storage
  useEffect(() => { saveLoreEntries(loreEntries); }, [loreEntries]);
  useEffect(() => { saveAIModels(models); }, [models]);
  useEffect(() => { savePersonality(personality); }, [personality]);
  useEffect(() => { saveMemoryLogs(memoryLogs); }, [memoryLogs]);
  useEffect(() => { saveGeneratedImages(generatedImages); }, [generatedImages]);
  useEffect(() => { saveSystemSettings(settings); }, [settings]);

  // Project Handlers
  const handleSelectProject = (id: string) => {
    setActiveProjectId(id);
    const selected = projects.find(p => p.id === id);
    if (selected) {
      setLoreEntries(selected.loreEntries || []);
    }
  };

  const handleCreateProject = (newProj: Omit<Project, 'id' | 'lastModified'>) => {
    const proj: Project = {
      ...newProj,
      id: `proj-${Date.now()}`,
      lastModified: new Date().toISOString()
    };
    setProjects(prev => [proj, ...prev]);
    setActiveProjectId(proj.id);
    setLoreEntries(proj.loreEntries || []);
  };

  const handleUpdateProject = (updated: Project) => {
    setProjects(prev => prev.map(p => p.id === updated.id ? { ...updated, lastModified: new Date().toISOString() } : p));
    if (updated.id === activeProjectId) {
      setLoreEntries(updated.loreEntries || []);
    }
  };

  // Handlers for Codex RAG
  const handleAddLoreEntry = (newEntry: Omit<LoreEntry, 'id' | 'updatedAt'>) => {
    const entry: LoreEntry = {
      ...newEntry,
      id: `lore-${Date.now()}`,
      updatedAt: new Date().toISOString()
    };
    setLoreEntries(prev => [entry, ...prev]);
    setProjects(prev => prev.map(p => p.id === activeProjectId ? { ...p, loreEntries: [entry, ...(p.loreEntries || [])], lastModified: new Date().toISOString() } : p));
  };

  const handleUpdateLoreEntry = (updated: LoreEntry) => {
    setLoreEntries(prev => prev.map(l => l.id === updated.id ? { ...updated, updatedAt: new Date().toISOString() } : l));
    setProjects(prev => prev.map(p => p.id === activeProjectId ? { ...p, loreEntries: (p.loreEntries || []).map(l => l.id === updated.id ? { ...updated, updatedAt: new Date().toISOString() } : l), lastModified: new Date().toISOString() } : p));
  };

  const handleDeleteLoreEntry = (id: string) => {
    setLoreEntries(prev => prev.filter(l => l.id !== id));
    setProjects(prev => prev.map(p => p.id === activeProjectId ? { ...p, loreEntries: (p.loreEntries || []).filter(l => l.id !== id), lastModified: new Date().toISOString() } : p));
  };

  // Handler for direct adoption from Assistant chat
  const handleAdoptFromChat = (title: string, category: any, content: string) => {
    const newEntry: LoreEntry = {
      id: `lore-${Date.now()}`,
      title,
      category,
      summary: title,
      content,
      tags: ['adoptado', 'oraculo', category],
      updatedAt: new Date().toISOString()
    };
    setLoreEntries(prev => [newEntry, ...prev]);
    setProjects(prev => prev.map(p => p.id === activeProjectId ? { ...p, loreEntries: [newEntry, ...(p.loreEntries || [])], lastModified: new Date().toISOString() } : p));
    // Also learn as memory rule if appropriate
    if (content.toLowerCase().includes('canon') || content.toLowerCase().includes('regla')) {
      setMemoryLogs(prev => [
        {
          id: `mem-${Date.now()}`,
          category: 'canon_rule',
          ruleText: `CANON ADOPTADO: ${title}`,
          source: 'chat_feedback',
          dateAdded: new Date().toISOString(),
          active: true,
          confidence: 100
        },
        ...prev
      ]);
    }
  };

  // Handlers for Memory
  const handleAddMemory = (newLog: Omit<MemoryLog, 'id' | 'dateAdded'>) => {
    setMemoryLogs(prev => [
      {
        ...newLog,
        id: `mem-${Date.now()}`,
        dateAdded: new Date().toISOString()
      },
      ...prev
    ]);
  };

  const handleToggleMemory = (id: string) => {
    setMemoryLogs(prev => prev.map(m => m.id === id ? { ...m, active: !m.active } : m));
  };

  const handleDeleteMemory = (id: string) => {
    setMemoryLogs(prev => prev.filter(m => m.id !== id));
  };

  // Handlers for Images
  const handleAddImage = (img: GeneratedImage) => {
    setGeneratedImages(prev => [img, ...prev]);
  };

  // Quick mic button handler from Navbar
  const handleQuickVoiceAsk = () => {
    setActiveTab('chat');
    if (isListening) {
      sttService.stopListening();
      setIsListening(false);
    } else {
      if (!sttService.isSupported()) {
        alert('Reconocimiento por micrófono no soportado en tu navegador actual. Intenta en Chrome o Edge.');
        return;
      }
      setIsListening(true);
      sttService.startListening(
        (text) => {
          // Add automatically to messages if completed
        },
        (err) => {
          console.error('Quick mic err:', err);
          setIsListening(false);
        }
      );
    }
  };

  const handleToggleSpeech = () => {
    if (isSpeaking) {
      ttsService.stop();
      setIsSpeaking(false);
    } else {
      setSettings(prev => ({ ...prev, autoSpeakResponses: !prev.autoSpeakResponses }));
    }
  };

  return (
    <div className="min-h-screen bg-[#0d0a08] text-[#ecd8b1] font-serif selection:bg-[#8c673b] selection:text-[#fff8e7] flex flex-col">
      
      {/* Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        activeModel={activeModel}
        models={models}
        settings={settings}
        isSpeaking={isSpeaking}
        onToggleSpeech={handleToggleSpeech}
        onOpenSettings={() => setShowSettingsModal(true)}
        onQuickVoiceAsk={handleQuickVoiceAsk}
        isListening={isListening}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        
        {activeTab === 'projects_library' && (
          <ProjectsLibraryTab
            projects={projects}
            activeProjectId={activeProjectId}
            onSelectProject={handleSelectProject}
            onCreateProject={handleCreateProject}
            onUpdateProject={handleUpdateProject}
          />
        )}

        {activeTab === 'chat' && (
          <ChatTab
            messages={messages}
            setMessages={setMessages}
            loreEntries={loreEntries}
            onAdoptLore={handleAdoptFromChat}
            personality={personality}
            setPersonality={setPersonality}
            activeModel={activeModel}
            models={models}
            memoryLogs={memoryLogs}
            isListening={isListening}
            setIsListening={setIsListening}
            isSpeaking={isSpeaking}
            setIsSpeaking={setIsSpeaking}
            autoSpeak={settings.autoSpeakResponses}
            characterProfiles={activeProject?.characterProfiles || []}
            monsterProfiles={activeProject?.monsterProfiles || []}
            activeProjectName={activeProject?.name || 'Proyecto Actual'}
          />
        )}

        {activeTab === 'image_studio' && (
          <ImageStudioTab
            images={generatedImages}
            onAddImage={handleAddImage}
            loreEntries={loreEntries}
            activeModel={activeModel}
            characterProfiles={activeProject?.characterProfiles || []}
          />
        )}

        {activeTab === 'ai_hub' && (
          <AIHubTab
            models={models}
            activeModel={activeModel}
            setActiveModel={setActiveModel}
            onUpdateModels={setModels}
          />
        )}

        {activeTab === 'ide_export' && (
          <IDEExportTab
            loreEntries={loreEntries}
            memoryLogs={memoryLogs}
          />
        )}

        {activeTab === 'pc_desktop' && (
          <DesktopPCSuiteTab />
        )}

      </main>

      {/* Settings Modal */}
      {showSettingsModal && (
        <SettingsModal
          settings={settings}
          onUpdateSettings={setSettings}
          onClose={() => setShowSettingsModal(false)}
        />
      )}

    </div>
  );
}
