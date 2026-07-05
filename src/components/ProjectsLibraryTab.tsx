import React, { useState } from 'react';
import { 
  Library, 
  Plus, 
  Check, 
  FolderGit2, 
  User, 
  Skull, 
  BookOpen, 
  Clock, 
  Sparkles, 
  Edit3, 
  Trash2, 
  AlertTriangle, 
  ShieldCheck, 
  ChevronRight,
  Search,
  Tag
} from 'lucide-react';
import { Project, CharacterProfile, MonsterProfile, LoreEntry } from '../types';

interface ProjectsLibraryTabProps {
  projects: Project[];
  activeProjectId: string;
  onSelectProject: (id: string) => void;
  onCreateProject: (newProj: Omit<Project, 'id' | 'lastModified'>) => void;
  onUpdateProject: (updated: Project) => void;
}

export const ProjectsLibraryTab: React.FC<ProjectsLibraryTabProps> = ({
  projects,
  activeProjectId,
  onSelectProject,
  onCreateProject,
  onUpdateProject
}) => {
  const [subTab, setSubTab] = useState<'overview' | 'characters' | 'monsters' | 'lore_modules'>('overview');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showAddCharModal, setShowAddCharModal] = useState(false);
  const [showAddMonModal, setShowAddMonModal] = useState(false);

  // New Project State
  const [newProjName, setNewProjName] = useState('');
  const [newProjDesc, setNewProjDesc] = useState('');
  const [newProjGenre, setNewProjGenre] = useState('Fantasía Oscura MMORPG');

  // New Character State
  const [newCharName, setNewCharName] = useState('');
  const [newCharRole, setNewCharRole] = useState('');
  const [newCharAppearance, setNewCharAppearance] = useState('');
  const [newCharFamily, setNewCharFamily] = useState('');

  // New Monster State
  const [newMonName, setNewMonName] = useState('');
  const [newMonAliases, setNewMonAliases] = useState('');
  const [newMonThreat, setNewMonThreat] = useState('Nivel 50 - Jefe de Falla');
  const [newMonDesc, setNewMonDesc] = useState('');

  const activeProject = projects.find(p => p.id === activeProjectId) || projects[0];

  const handleCreateNewProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjName.trim()) return;
    onCreateProject({
      name: newProjName,
      description: newProjDesc || 'Proyecto en desarrollo canónico para novela y videojuego.',
      genre: newProjGenre,
      loreEntries: [],
      characterProfiles: [],
      monsterProfiles: [],
      memoryLogs: []
    });
    setNewProjName('');
    setNewProjDesc('');
    setShowCreateModal(false);
  };

  const handleAddCharacter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCharName.trim() || !activeProject) return;
    const newChar: CharacterProfile = {
      id: `char-${Date.now()}`,
      name: newCharName,
      role: newCharRole || 'Protagonista Principal',
      physicalDescription: newCharAppearance || 'Sin descripción física especificada.',
      familyFacts: newCharFamily ? newCharFamily.split('\n').filter(Boolean) : ['Sin datos familiares.'],
      canonicalNotes: 'Perfil creado en la bóveda de personajes canónicos.'
    };
    const updated: Project = {
      ...activeProject,
      characterProfiles: [newChar, ...(activeProject.characterProfiles || [])],
      lastModified: new Date().toISOString()
    };
    onUpdateProject(updated);
    setNewCharName('');
    setNewCharRole('');
    setNewCharAppearance('');
    setNewCharFamily('');
    setShowAddCharModal(false);
  };

  const handleAddMonster = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMonName.trim() || !activeProject) return;
    const newMon: MonsterProfile = {
      id: `mon-${Date.now()}`,
      officialName: newMonName,
      aliases: newMonAliases ? newMonAliases.split(',').map(a => a.trim()).filter(Boolean) : [],
      threatLevel: newMonThreat,
      description: newMonDesc || 'Entidad del abismo sin clasificar.',
      dropTable: ['Esquirla de Éter Canónica x1', 'Reliquia Antigua x1']
    };
    const updated: Project = {
      ...activeProject,
      monsterProfiles: [newMon, ...(activeProject.monsterProfiles || [])],
      lastModified: new Date().toISOString()
    };
    onUpdateProject(updated);
    setNewMonName('');
    setNewMonAliases('');
    setNewMonDesc('');
    setShowAddMonModal(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Header & Project Selector (Grimoire Vault) */}
      <div className="panel p-6 shadow-2xl relative overflow-hidden">
        <div className="corner-rivet top-3 left-3" />
        <div className="corner-rivet top-3 right-3" />
        <div className="corner-rivet bottom-3 left-3" />
        <div className="corner-rivet bottom-3 right-3" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-xl bg-[#3d291c] border-2 border-[#8c673b] text-[#f1d49a] shadow-lg candle">
                <Library className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-2xl font-decorative font-bold text-[#e6c892] flex items-center space-x-2">
                  <span>Biblioteca Arcanorum & Códice</span>
                  <span className="text-xs bg-[#3b2719] text-[#f1d49a] border border-[#8c673b] px-2.5 py-0.5 rounded-full font-mono shadow-inner">
                    Sello Canónico
                  </span>
                </h2>
                <p className="text-sm text-[#b5966a] italic font-serif">
                  Selecciona el universo o grimorio narrativo con el que interactuará hoy el Oráculo IA.
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={() => setShowCreateModal(true)}
            className="btn-gold text-sm"
          >
            <Plus className="w-4 h-4 text-[#fff8e7]" />
            <span>Forjar Nuevo Grimorio / Universo</span>
          </button>
        </div>

        {/* Project Selector Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          {projects.map(proj => {
            const isSelected = proj.id === activeProjectId;
            return (
              <div
                key={proj.id}
                onClick={() => onSelectProject(proj.id)}
                className={`p-5 rounded-xl border-2 transition-all cursor-pointer relative overflow-hidden group ${
                  isSelected
                    ? 'parchment scale-[1.02] shadow-2xl'
                    : 'leather hover:border-[#c9a768] hover:scale-[1.01]'
                }`}
              >
                {isSelected && (
                  <div className="absolute top-0 right-0 bg-[#3d291c] text-[#f1d49a] border-l border-b border-[#8c673b] text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-bl-lg font-mono shadow-md">
                    ★ Activo
                  </div>
                )}
                <div className="flex items-start justify-between">
                  <h3 className={`font-decorative font-bold text-lg transition-colors ${
                    isSelected ? 'text-[#1a0f07]' : 'text-[#e6c892] group-hover:text-[#f1d49a]'
                  }`}>
                    {proj.name}
                  </h3>
                </div>
                <p className={`text-xs mt-2 line-clamp-2 italic ${
                  isSelected ? 'text-[#3d291c]' : 'text-[#baa27d]'
                }`}>
                  {proj.description}
                </p>
                <div className={`flex items-center justify-between mt-4 pt-3 border-t text-[11px] font-mono ${
                  isSelected ? 'border-[#8f6b47] text-[#4a2c1b]' : 'border-[#5a4229] text-[#8f6b47]'
                }`}>
                  <span className="font-semibold">{proj.genre}</span>
                  <span className="flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>Modif: {new Date(proj.lastModified).toLocaleDateString()}</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Active Project Dashboard & Canon Modules */}
      {activeProject && (
        <div className="panel p-6 space-y-6 relative shadow-2xl">
          <div className="corner-rivet top-3 left-3" />
          <div className="corner-rivet top-3 right-3" />
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-[#5a4229] pb-4">
            <div>
              <span className="text-xs font-mono uppercase text-[#c9a768] tracking-widest font-semibold flex items-center gap-1.5">
                <span className="gem-indicator gem-green" />
                Grimorio Sincronizado en IDE
              </span>
              <h3 className="text-3xl font-decorative font-bold text-[#e6c892] mt-1">{activeProject.name}</h3>
              <p className="text-sm text-[#b5966a] italic font-serif">{activeProject.description}</p>
            </div>

            {/* Sub-navigation inside Project */}
            <div className="flex flex-wrap items-center gap-1.5 bg-[#17110d] p-1.5 rounded-xl border-2 border-[#5a4229]">
              <button
                onClick={() => setSubTab('overview')}
                className={`grimoire-tab ${subTab === 'overview' ? 'active' : ''}`}
              >
                <span>Resumen</span>
              </button>
              <button
                onClick={() => setSubTab('characters')}
                className={`grimoire-tab ${subTab === 'characters' ? 'active' : ''}`}
              >
                <User className="w-3.5 h-3.5 text-[#c9a768]" />
                <span>Árbol Personajes ({activeProject.characterProfiles?.length || 0})</span>
              </button>
              <button
                onClick={() => setSubTab('monsters')}
                className={`grimoire-tab ${subTab === 'monsters' ? 'active' : ''}`}
              >
                <Skull className="w-3.5 h-3.5 text-[#8d3526]" />
                <span>Bestiario ({activeProject.monsterProfiles?.length || 0})</span>
              </button>
              <button
                onClick={() => setSubTab('lore_modules')}
                className={`grimoire-tab ${subTab === 'lore_modules' ? 'active' : ''}`}
              >
                <FolderGit2 className="w-3.5 h-3.5 text-[#5e8f5a]" />
                <span>Módulos ({activeProject.loreEntries?.length || 0})</span>
              </button>
            </div>
          </div>

          {/* SUB-TAB: Overview */}
          {subTab === 'overview' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="lore-card space-y-3">
                <div className="flex items-center space-x-2 text-[#f1d49a] font-decorative font-bold text-base">
                  <Sparkles className="w-5 h-5 text-[#c9a768]" />
                  <h4>Auditoría de Coherencia IA</h4>
                </div>
                <p className="text-xs text-[#baa27d] leading-relaxed italic font-serif">
                  El Asistente Oráculo escanea en tiempo real los nombres de tus monstruos y los atributos familiares/físicos de tus héroes. Si intentas llamar al héroe con un rasgo incongruente, el IDE te alertará.
                </p>
                <div className="p-3 bg-[#17110c] border border-[#70502f] rounded-lg text-xs text-[#e6c892] font-mono shadow-inner">
                  ✓ Sincronización de Rasgos Físicos Activa
                  <br />✓ Apoyo de Nomenclatura en Monstruos Activo
                </div>
              </div>

              <div className="lore-card !border-l-[#5e8f5a] space-y-3">
                <div className="flex items-center space-x-2 text-[#5e8f5a] font-decorative font-bold text-base">
                  <ShieldCheck className="w-5 h-5" />
                  <h4>Protección Canónica de Lore</h4>
                </div>
                <p className="text-xs text-[#baa27d] leading-relaxed italic font-serif">
                  Cada vez que añades un hecho (ej. *"El Héroe no tenía madre"* o *"El monstruo se llama Estatuario Caído"*), la IA lo inscribe como ley inmutable para la generación de texto e imágenes.
                </p>
                <div className="p-3 bg-[#17110c] border border-[#5e8f5a]/40 rounded-lg text-xs text-[#a3e29f] font-mono shadow-inner">
                  ✓ Motor Oakhaven RAG Sincronizado
                  <br />✓ Bóveda Cifrada para IDE
                </div>
              </div>

              <div className="lore-card !border-l-[#c9a768] space-y-3">
                <div className="flex items-center space-x-2 text-[#c9a768] font-decorative font-bold text-base">
                  <BookOpen className="w-5 h-5" />
                  <h4>Estructura de la Bóveda</h4>
                </div>
                <p className="text-xs text-[#baa27d] leading-relaxed italic font-serif">
                  Tu proyecto se exporta en una estructura limpia de carpetas MD y JSON lista para compilar sin errores en Visual Studio Code.
                </p>
                <div className="p-3 bg-[#17110c] border border-[#8c673b] rounded-lg text-xs text-[#f1d49a] font-mono shadow-inner">
                  ✓ Módulos: Glosario, Temario, Cronología
                  <br />✓ Paquete ZIP Cero-Fallas
                </div>
              </div>
            </div>
          )}

          {/* SUB-TAB: Characters */}
          {subTab === 'characters' && (
            <div className="space-y-4 font-serif">
              <div className="flex items-center justify-between border-b-2 border-[#5a4229] pb-3">
                <div>
                  <h4 className="text-lg font-decorative font-bold text-[#e6c892]">Árbol y Fichas Canónicas de Personajes</h4>
                  <p className="text-xs text-[#baa27d] italic font-serif">El Oráculo usa estos datos para evitar contradicciones en relatos e inyectar el aspecto exacto al forjar ilustraciones.</p>
                </div>
                <button
                  onClick={() => setShowAddCharModal(true)}
                  className="btn-gold !py-1.5 !px-3.5 !text-xs font-semibold flex items-center space-x-1.5 shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Inscribir Personaje al Canon</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(activeProject.characterProfiles || []).map(char => (
                  <div key={char.id} className="leather p-4 rounded-xl border-2 border-[#5a4229] hover:border-[#c9a768] transition-all space-y-3 shadow-md">
                    <div className="flex items-start justify-between">
                      <div>
                        <h5 className="font-decorative font-bold text-[#e6c892] text-base flex items-center space-x-2">
                          <span>{char.name}</span>
                          <span className="text-[10px] bg-[#17110d] text-[#f1d49a] border border-[#8c673b] px-2 py-0.5 rounded font-mono uppercase font-bold">
                            {char.role}
                          </span>
                        </h5>
                      </div>
                    </div>
                    <div className="text-xs parchment p-3 rounded-lg border-2 border-[#7a5734] space-y-1 text-[#24170d] shadow-inner font-serif italic">
                      <span className="text-[#8f6b47] font-mono block uppercase text-[10px] font-bold">Aspecto Canónico (Inyectado en Ilustraciones):</span>
                      <p className="text-[#1a0f07] font-bold">"{char.physicalDescription}"</p>
                    </div>
                    <div className="space-y-1 pt-1">
                      <span className="text-[10px] font-mono uppercase text-[#baa27d] font-bold">Hechos Familiares (Protegidos por Auditor Oracular):</span>
                      <ul className="text-xs text-[#ecd8b1] space-y-1 font-serif italic">
                        {char.familyFacts.map((fact, idx) => (
                          <li key={idx} className="flex items-center space-x-1.5">
                            <Check className="w-3.5 h-3.5 text-[#228b22] shrink-0" />
                            <span>{fact}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
                {(activeProject.characterProfiles || []).length === 0 && (
                  <div className="col-span-2 p-8 text-center bg-[#0d0a08]/60 rounded-xl border-2 border-dashed border-[#5a4229] text-[#9c8263] text-xs font-serif italic">
                    No hay personajes inscritos en este grimorio aún. ¡Añade el primero para activar la protección de coherencia!
                  </div>
                )}
              </div>
            </div>
          )}

          {/* SUB-TAB: Monsters */}
          {subTab === 'monsters' && (
            <div className="space-y-4 font-serif">
              <div className="flex items-center justify-between border-b-2 border-[#5a4229] pb-3">
                <div>
                  <h4 className="text-lg font-decorative font-bold text-[#e6c892]">Monstruario y Glosario de Bestias</h4>
                  <p className="text-xs text-[#baa27d] italic font-serif">Si te equivocas en el nombre de una bestia en tu relato, el Oráculo te sugerirá el nombre oficial registrado aquí.</p>
                </div>
                <button
                  onClick={() => setShowAddMonModal(true)}
                  className="btn-gold !py-1.5 !px-3.5 !text-xs font-semibold flex items-center space-x-1.5 shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Inscribir Bestia / Jefe</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(activeProject.monsterProfiles || []).map(mon => (
                  <div key={mon.id} className="leather p-4 rounded-xl border-2 border-[#8d3526]/80 hover:border-[#c9a768] transition-all space-y-3 shadow-md">
                    <div className="flex items-start justify-between">
                      <div>
                        <h5 className="font-decorative font-bold text-[#e6c892] text-base flex items-center space-x-2">
                          <span>{mon.officialName}</span>
                          <span className="text-[10px] bg-[#3d1c15] text-[#ffb8a8] border border-[#8d3526] px-2 py-0.5 rounded font-mono uppercase font-bold">
                            {mon.threatLevel}
                          </span>
                        </h5>
                      </div>
                    </div>
                    {mon.aliases && mon.aliases.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 items-center">
                        <span className="text-[10px] text-[#baa27d] font-mono font-bold">Alias/Incorrecciones detectables:</span>
                        {mon.aliases.map((alias, idx) => (
                          <span key={idx} className="text-[10px] bg-[#17110d] text-[#e6c892] px-2 py-0.5 rounded border border-[#8c673b] font-mono font-bold candle">
                            "{alias}"
                          </span>
                        ))}
                      </div>
                    )}
                    <p className="text-xs text-[#ecd8b1] leading-relaxed font-serif italic">{mon.description}</p>
                    <div className="pt-2.5 border-t-2 border-[#5a4229] text-[11px] text-[#baa27d] font-mono flex items-center justify-between font-semibold">
                      <span>Botín Canónico (Drops): {mon.dropTable.join(', ')}</span>
                    </div>
                  </div>
                ))}
                {(activeProject.monsterProfiles || []).length === 0 && (
                  <div className="col-span-2 p-8 text-center bg-[#0d0a08]/60 rounded-xl border-2 border-dashed border-[#5a4229] text-[#9c8263] text-xs font-serif italic">
                    Monstruario vacío. Añade bestias o jefes de falla para que el Oráculo audite tus batallas.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* SUB-TAB: Lore Modules */}
          {subTab === 'lore_modules' && (
            <div className="space-y-4 font-serif">
              <div className="flex items-center justify-between border-b-2 border-[#5a4229] pb-3">
                <div>
                  <h4 className="text-lg font-decorative font-bold text-[#e6c892]">Módulos Canónicos del Códice</h4>
                  <p className="text-xs text-[#baa27d] italic font-serif">Glosario, Temario, Cronología y Reglas Cósmicas vinculadas a <strong className="text-[#f1d49a]">{activeProject.name}</strong>.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {(activeProject.loreEntries || []).map(entry => (
                  <div key={entry.id} className="leather p-4 rounded-xl border-2 border-[#5a4229] hover:border-[#c9a768] transition-all space-y-2 shadow-md">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded bg-[#17110d] text-[#f1d49a] border border-[#8c673b] candle">
                        {entry.category}
                      </span>
                      <span className="text-[10px] text-[#8f6b47] font-mono font-semibold">
                        {new Date(entry.updatedAt).toLocaleDateString()}
                      </span>
                    </div>
                    <h5 className="font-decorative font-bold text-[#e6c892] text-sm">{entry.title}</h5>
                    <p className="text-xs text-[#baa27d] line-clamp-3 font-serif italic">{entry.content}</p>
                  </div>
                ))}
                {(activeProject.loreEntries || []).length === 0 && (
                  <div className="col-span-2 p-8 text-center bg-[#0d0a08]/60 rounded-xl border-2 border-dashed border-[#5a4229] text-[#9c8263] text-xs font-serif italic">
                    No hay módulos de lore en este grimorio. Puedes añadir o adoptar sugerencias desde la pestaña Códice u Oráculo.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* CREATE PROJECT MODAL */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-[#0d0a08]/85 backdrop-blur-sm z-50 flex items-center justify-center p-4 font-serif">
          <div className="panel max-w-lg w-full p-6 space-y-4 shadow-2xl animate-scaleUp relative border-2 border-[#8c673b]">
            <div className="corner-rivet top-3 left-3" />
            <div className="corner-rivet top-3 right-3" />
            <h3 className="text-lg font-decorative font-bold text-[#e6c892] flex items-center space-x-2 border-b-2 border-[#5a4229] pb-3">
              <Plus className="w-5 h-5 text-[#c9a768] candle" />
              <span>Forjar Nuevo Grimorio / Universo</span>
            </h3>
            <p className="text-xs text-[#baa27d] italic font-serif">
              Crea un espacio independiente con su propio canon, personajes, monstruario y memoria para que no se mezcle con otras historias ni se altere la veracidad.
            </p>
            <form onSubmit={handleCreateNewProject} className="space-y-4">
              <div>
                <label className="block text-xs font-mono font-bold text-[#baa27d] mb-1 uppercase">Nombre del Proyecto / Libro / MMORPG</label>
                <input
                  type="text"
                  required
                  placeholder="ej. Crónicas de Aetheria: El Sexto Sello"
                  value={newProjName}
                  onChange={e => setNewProjName(e.target.value)}
                  className="w-full bg-[#0d0a08] border-2 border-[#5a4229] rounded-xl p-3 text-sm text-[#ecd8b1] focus:outline-none focus:border-[#c9a768] font-serif shadow-inner"
                />
              </div>
              <div>
                <label className="block text-xs font-mono font-bold text-[#baa27d] mb-1 uppercase">Género / Estilo Narrativo</label>
                <input
                  type="text"
                  placeholder="ej. Fantasía Oscura, Ciberpunk Noir, High Fantasy"
                  value={newProjGenre}
                  onChange={e => setNewProjGenre(e.target.value)}
                  className="w-full bg-[#0d0a08] border-2 border-[#5a4229] rounded-xl p-3 text-sm text-[#ecd8b1] focus:outline-none focus:border-[#c9a768] font-serif shadow-inner"
                />
              </div>
              <div>
                <label className="block text-xs font-mono font-bold text-[#baa27d] mb-1 uppercase">Sinopsis Breve</label>
                <textarea
                  rows={3}
                  placeholder="De qué trata este lore..."
                  value={newProjDesc}
                  onChange={e => setNewProjDesc(e.target.value)}
                  className="w-full bg-[#0d0a08] border-2 border-[#5a4229] rounded-xl p-3 text-sm text-[#ecd8b1] focus:outline-none focus:border-[#c9a768] font-serif italic resize-none shadow-inner"
                />
              </div>
              <div className="flex justify-end space-x-3 pt-3 border-t-2 border-[#5a4229]">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="btn-medieval !py-2 !px-4 !text-xs font-medium"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="btn-gold !py-2 !px-5 !text-xs font-bold shadow-lg"
                >
                  Forjar e Iniciar Grimorio
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD CHARACTER MODAL */}
      {showAddCharModal && (
        <div className="fixed inset-0 bg-[#0d0a08]/85 backdrop-blur-sm z-50 flex items-center justify-center p-4 font-serif">
          <div className="panel max-w-lg w-full p-6 space-y-4 shadow-2xl animate-scaleUp relative border-2 border-[#8c673b]">
            <div className="corner-rivet top-3 left-3" />
            <div className="corner-rivet top-3 right-3" />
            <h3 className="text-lg font-decorative font-bold text-[#e6c892] flex items-center space-x-2 border-b-2 border-[#5a4229] pb-3">
              <User className="w-5 h-5 text-[#c9a768] candle" />
              <span>Inscribir Personaje Canónico</span>
            </h3>
            <form onSubmit={handleAddCharacter} className="space-y-3.5">
              <div>
                <label className="block text-xs font-mono font-bold text-[#baa27d] mb-1 uppercase">Nombre Canónico</label>
                <input
                  type="text"
                  required
                  placeholder="ej. El Héroe / Kaelen Joven"
                  value={newCharName}
                  onChange={e => setNewCharName(e.target.value)}
                  className="w-full bg-[#0d0a08] border-2 border-[#5a4229] rounded-xl p-2.5 text-sm text-[#ecd8b1] focus:outline-none focus:border-[#c9a768] font-serif shadow-inner"
                />
              </div>
              <div>
                <label className="block text-xs font-mono font-bold text-[#baa27d] mb-1 uppercase">Rol / Arquetipo</label>
                <input
                  type="text"
                  placeholder="ej. Rey Guerrero / Protagonista"
                  value={newCharRole}
                  onChange={e => setNewCharRole(e.target.value)}
                  className="w-full bg-[#0d0a08] border-2 border-[#5a4229] rounded-xl p-2.5 text-sm text-[#ecd8b1] focus:outline-none focus:border-[#c9a768] font-serif shadow-inner"
                />
              </div>
              <div>
                <label className="block text-xs font-mono font-bold text-[#baa27d] mb-1 uppercase">Aspecto Físico Canónico (para IA de imágenes)</label>
                <input
                  type="text"
                  placeholder="ej. robusto de tez blanca con cabello negro azabache..."
                  value={newCharAppearance}
                  onChange={e => setNewCharAppearance(e.target.value)}
                  className="w-full bg-[#0d0a08] border-2 border-[#5a4229] rounded-xl p-2.5 text-sm text-[#ecd8b1] focus:outline-none focus:border-[#c9a768] font-serif shadow-inner"
                />
              </div>
              <div>
                <label className="block text-xs font-mono font-bold text-[#baa27d] mb-1 uppercase">Hechos Familiares / Leyes (1 por línea)</label>
                <textarea
                  rows={3}
                  placeholder="No tenía madre (falleció al nacer)&#10;Su padre era herrero"
                  value={newCharFamily}
                  onChange={e => setNewCharFamily(e.target.value)}
                  className="w-full bg-[#0d0a08] border-2 border-[#5a4229] rounded-xl p-2.5 text-sm text-[#ecd8b1] focus:outline-none focus:border-[#c9a768] font-serif italic resize-none shadow-inner"
                />
              </div>
              <div className="flex justify-end space-x-3 pt-3 border-t-2 border-[#5a4229]">
                <button type="button" onClick={() => setShowAddCharModal(false)} className="btn-medieval !py-2 !px-4 !text-xs font-medium">
                  Cancelar
                </button>
                <button type="submit" className="btn-gold !py-2 !px-5 !text-xs font-bold shadow-lg">
                  Inscribir Personaje
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD MONSTER MODAL */}
      {showAddMonModal && (
        <div className="fixed inset-0 bg-[#0d0a08]/85 backdrop-blur-sm z-50 flex items-center justify-center p-4 font-serif">
          <div className="panel max-w-lg w-full p-6 space-y-4 shadow-2xl animate-scaleUp relative border-2 border-[#8c673b]">
            <div className="corner-rivet top-3 left-3" />
            <div className="corner-rivet top-3 right-3" />
            <h3 className="text-lg font-decorative font-bold text-[#e6c892] flex items-center space-x-2 border-b-2 border-[#5a4229] pb-3">
              <Skull className="w-5 h-5 text-[#8d3526] candle" />
              <span>Inscribir Bestia / Monstruo al Bestiario</span>
            </h3>
            <form onSubmit={handleAddMonster} className="space-y-3.5">
              <div>
                <label className="block text-xs font-mono font-bold text-[#baa27d] mb-1 uppercase">Nombre Canónico Oficial</label>
                <input
                  type="text"
                  required
                  placeholder="ej. Estatuario Caído"
                  value={newMonName}
                  onChange={e => setNewMonName(e.target.value)}
                  className="w-full bg-[#0d0a08] border-2 border-[#5a4229] rounded-xl p-2.5 text-sm text-[#ecd8b1] focus:outline-none focus:border-[#c9a768] font-serif shadow-inner"
                />
              </div>
              <div>
                <label className="block text-xs font-mono font-bold text-[#baa27d] mb-1 uppercase">Alias / Nombres erróneos comunes (separados por coma)</label>
                <input
                  type="text"
                  placeholder="ej. Estatuario Oscuro, Golem de Cuarzo"
                  value={newMonAliases}
                  onChange={e => setNewMonAliases(e.target.value)}
                  className="w-full bg-[#0d0a08] border-2 border-[#5a4229] rounded-xl p-2.5 text-sm text-[#ecd8b1] focus:outline-none focus:border-[#c9a768] font-serif shadow-inner"
                />
              </div>
              <div>
                <label className="block text-xs font-mono font-bold text-[#baa27d] mb-1 uppercase">Nivel de Amenaza / Stats</label>
                <input
                  type="text"
                  placeholder="ej. Nivel 55 - Jefe de Falla Somática"
                  value={newMonThreat}
                  onChange={e => setNewMonThreat(e.target.value)}
                  className="w-full bg-[#0d0a08] border-2 border-[#5a4229] rounded-xl p-2.5 text-sm text-[#ecd8b1] focus:outline-none focus:border-[#c9a768] font-serif shadow-inner"
                />
              </div>
              <div>
                <label className="block text-xs font-mono font-bold text-[#baa27d] mb-1 uppercase">Descripción y Mecánicas</label>
                <textarea
                  rows={3}
                  placeholder="Descripción de combate para la novela o el videojuego..."
                  value={newMonDesc}
                  onChange={e => setNewMonDesc(e.target.value)}
                  className="w-full bg-[#0d0a08] border-2 border-[#5a4229] rounded-xl p-2.5 text-sm text-[#ecd8b1] focus:outline-none focus:border-[#c9a768] font-serif italic resize-none shadow-inner"
                />
              </div>
              <div className="flex justify-end space-x-3 pt-3 border-t-2 border-[#5a4229]">
                <button type="button" onClick={() => setShowAddMonModal(false)} className="btn-medieval !py-2 !px-4 !text-xs font-medium">
                  Cancelar
                </button>
                <button type="submit" className="btn-gold !py-2 !px-5 !text-xs font-bold shadow-lg">
                  Inscribir Bestia
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
