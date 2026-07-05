import React, { useState } from 'react';
import { 
  BookOpen, 
  Search, 
  Plus, 
  Edit3, 
  Trash2, 
  ShieldCheck, 
  Sparkles, 
  Tag, 
  Clock, 
  Lock, 
  Unlock, 
  RefreshCw, 
  CheckCircle,
  AlertTriangle,
  FileText
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { LoreEntry, LoreCategory } from '../types';
import { analyzeLoreCodex } from '../services/api';

interface CodexTabProps {
  loreEntries: LoreEntry[];
  onAddEntry: (entry: Omit<LoreEntry, 'id' | 'updatedAt'>) => void;
  onUpdateEntry: (entry: LoreEntry) => void;
  onDeleteEntry: (id: string) => void;
}

export const CodexTab: React.FC<CodexTabProps> = ({
  loreEntries,
  onAddEntry,
  onUpdateEntry,
  onDeleteEntry
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEntry, setSelectedEntry] = useState<LoreEntry | null>(loreEntries[0] || null);
  const [isEditing, setIsEditing] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [aiAnalysisResult, setAiAnalysisResult] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Form states for creating/editing
  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState<LoreCategory>('factions');
  const [formSummary, setFormSummary] = useState('');
  const [formContent, setFormContent] = useState('');
  const [formTags, setFormTags] = useState('');
  const [formSecret, setFormSecret] = useState(false);

  const categories: { id: string; label: string; icon: string }[] = [
    { id: 'all', label: 'Todo el Códice', icon: '📚' },
    { id: 'factions', label: 'Facciones', icon: '🏛️' },
    { id: 'characters', label: 'Personajes & NPCs', icon: '🧙‍♂️' },
    { id: 'magic_cosmology', label: 'Magia & Cosmología', icon: '🔮' },
    { id: 'geography', label: 'Geografía & Reinos', icon: '🗺️' },
    { id: 'timeline', label: 'Línea de Tiempo', icon: '⏳' },
    { id: 'items_artifacts', label: 'Ítems & Artefactos', icon: '⚔️' },
    { id: 'quests', label: 'Misiones MMORPG', icon: '📜' },
    { id: 'bestiary', label: 'Bestiario & Jefes', icon: '🐉' },
    { id: 'notes', label: 'Notas de Sesión', icon: '📝' },
  ];

  const filteredEntries = loreEntries.filter(entry => {
    const matchesCat = selectedCategory === 'all' || entry.category === selectedCategory;
    const matchesQuery = entry.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         entry.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         entry.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesQuery;
  });

  const handleStartCreate = () => {
    setIsCreating(true);
    setIsEditing(false);
    setFormTitle('');
    setFormCategory('factions');
    setFormSummary('');
    setFormContent('# Nuevo Capítulo de Lore\n\nEscribe aquí la descripción canónica para tu libro o estadísticas de juego MMORPG.');
    setFormTags('lore, canon, mmorpg');
    setFormSecret(false);
  };

  const handleStartEdit = (entry: LoreEntry) => {
    setIsEditing(true);
    setIsCreating(false);
    setFormTitle(entry.title);
    setFormCategory(entry.category);
    setFormSummary(entry.summary);
    setFormContent(entry.content);
    setFormTags(entry.tags.join(', '));
    setFormSecret(entry.isSecret || false);
  };

  const handleSave = () => {
    if (!formTitle.trim()) return;

    const tagsArray = formTags.split(',').map(t => t.trim()).filter(Boolean);

    if (isCreating) {
      onAddEntry({
        title: formTitle,
        category: formCategory,
        summary: formSummary || formTitle,
        content: formContent,
        tags: tagsArray,
        isSecret: formSecret
      });
      setIsCreating(false);
    } else if (isEditing && selectedEntry) {
      onUpdateEntry({
        ...selectedEntry,
        title: formTitle,
        category: formCategory,
        summary: formSummary,
        content: formContent,
        tags: tagsArray,
        isSecret: formSecret
      });
      setIsEditing(false);
    }
  };

  const handleRunAiAudit = async (task: 'consistency' | 'quest_generate') => {
    setIsAnalyzing(true);
    setAiAnalysisResult(null);
    try {
      const res = await analyzeLoreCodex(loreEntries, task, selectedEntry?.id);
      setAiAnalysisResult(res.analysis);
    } catch (e: any) {
      setAiAnalysisResult(`⚠️ Error en auditoría: ${e.message}`);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-8.5rem)]">
      
      {/* Left Column: Categories & Search List */}
      <div className="lg:col-span-4 panel p-4 flex flex-col justify-between overflow-hidden shadow-2xl relative font-serif">
        <div className="corner-rivet top-3 left-3" />
        <div className="corner-rivet top-3 right-3" />
        
        <div className="space-y-3 flex-1 flex flex-col overflow-hidden">
          {/* Header & New Button */}
          <div className="flex items-center justify-between pb-2.5 border-b-2 border-[#5a4229]">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-5 h-5 text-[#c9a768] candle" />
              <h3 className="font-decorative font-bold text-[#e6c892] text-base">Códice RAG Vault</h3>
            </div>
            <button
              onClick={handleStartCreate}
              className="btn-gold !py-1.5 !px-3 !text-xs font-semibold flex items-center space-x-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Nuevo Lore</span>
            </button>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-[#7a6248] absolute left-3 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por título, tag o palabra en lore..."
              className="w-full bg-[#0d0a08] border-2 border-[#5a4229] rounded-xl pl-9 pr-4 py-2 text-xs text-[#ecd8b1] placeholder-[#7a6248] focus:outline-none focus:border-[#c9a768] shadow-inner font-serif"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center space-x-1 overflow-x-auto pb-1 no-scrollbar">
            {categories.slice(0, 5).map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-all flex items-center space-x-1 ${
                  selectedCategory === cat.id
                    ? 'bg-[#3d291c] text-[#f1d49a] border border-[#c9a768] candle'
                    : 'leather text-[#baa27d] border border-[#5a4229] hover:border-[#8c673b] hover:text-[#e6c892]'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label.split(' ')[0]}</span>
              </button>
            ))}
          </div>

          {/* Entry List */}
          <div className="flex-1 overflow-y-auto space-y-2 pr-1">
            {filteredEntries.length === 0 ? (
              <div className="text-center py-8 text-xs text-[#9c8263] italic">
                No se encontraron entradas en este tomo del Códice.
              </div>
            ) : (
              filteredEntries.map(entry => (
                <div
                  key={entry.id}
                  onClick={() => {
                    setSelectedEntry(entry);
                    setIsEditing(false);
                    setIsCreating(false);
                  }}
                  className={`p-3 rounded-xl border-2 cursor-pointer transition-all ${
                    selectedEntry?.id === entry.id && !isCreating
                      ? 'bg-[#3d291c] border-[#c9a768] text-[#f1d49a] shadow-md candle'
                      : 'leather border-[#5a4229] text-[#baa27d] hover:border-[#8c673b] hover:text-[#e6c892]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-xs sm:text-sm text-[#e6c892] truncate pr-2 font-decorative">
                      {entry.title}
                    </h4>
                    {entry.isSecret && (
                      <span title="Lore Secreto / Revelación Tarde en el Juego">
                        <Lock className="w-3.5 h-3.5 text-[#d8af62] flex-shrink-0" />
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-[#9c8263] line-clamp-2 mt-1 italic font-serif">
                    {entry.summary}
                  </p>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#5a4229] text-[10px] text-[#8f6b47] font-mono font-semibold">
                    <span className="uppercase tracking-wider text-[#c9a768]">
                      {entry.category.replace('_', ' ')}
                    </span>
                    <span>{new Date(entry.updatedAt).toLocaleDateString()}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* AI Worldbuilding Tools Toolbar */}
        <div className="pt-3 border-t-2 border-[#5a4229] space-y-2">
          <span className="text-[10px] font-bold text-[#d8af62] uppercase tracking-wider block font-decorative">
            ⚡ Auditoría & Generación RAG (Mythos Engine)
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleRunAiAudit('consistency')}
              disabled={isAnalyzing}
              className="leather hover:bg-[#3d291c] border-2 border-[#5a4229] hover:border-[#c9a768] p-2 rounded-xl text-xs text-[#e6c892] font-semibold transition-all flex items-center justify-center space-x-1.5 shadow-sm"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#228b22]" />
              <span>Auditar Canon</span>
            </button>
            <button
              onClick={() => handleRunAiAudit('quest_generate')}
              disabled={isAnalyzing}
              className="leather hover:bg-[#3d291c] border-2 border-[#5a4229] hover:border-[#c9a768] p-2 rounded-xl text-xs text-[#e6c892] font-semibold transition-all flex items-center justify-center space-x-1.5 shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#c9a768] candle" />
              <span>Crear Misión MMORPG</span>
            </button>
          </div>
        </div>

      </div>

      {/* Right Column: Viewer / Editor / AI Analysis */}
      <div className="lg:col-span-8 panel p-6 flex flex-col justify-between overflow-y-auto shadow-2xl relative font-serif">
        <div className="corner-rivet top-3 left-3" />
        <div className="corner-rivet top-3 right-3" />
        
        {isAnalyzing ? (
          <div className="h-full flex flex-col items-center justify-center space-y-4 text-center font-serif italic">
            <RefreshCw className="w-10 h-10 animate-spin text-[#c9a768] candle" />
            <h3 className="font-decorative font-bold text-[#e6c892] text-lg">Consultando el Oráculo y Cruzando Códices...</h3>
            <p className="text-xs text-[#baa27d] max-w-md leading-relaxed">
              Examinando líneas de tiempo, coherencia canónica y progresión legendaria para el universo.
            </p>
          </div>
        ) : aiAnalysisResult ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b-2 border-[#5a4229]">
              <div className="flex items-center space-x-2.5">
                <Sparkles className="w-5 h-5 text-[#c9a768] candle" />
                <h3 className="font-decorative font-bold text-[#e6c892] text-base">Reporte del Oráculo Mágico</h3>
              </div>
              <button
                onClick={() => setAiAnalysisResult(null)}
                className="btn-medieval !py-1 !px-3 !text-xs"
              >
                Cerrar Códice
              </button>
            </div>
            <div className="prose prose-invert prose-sm max-w-none bg-[#0d0a08] p-6 rounded-2xl border-2 border-[#5a4229] text-[#ecd8b1] shadow-inner font-serif leading-relaxed">
              <ReactMarkdown>{aiAnalysisResult}</ReactMarkdown>
            </div>
          </div>
        ) : isCreating || isEditing ? (
          /* Create / Edit Form */
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b-2 border-[#5a4229]">
              <h3 className="font-decorative font-bold text-[#e6c892] text-base flex items-center space-x-2">
                <Edit3 className="w-4 h-4 text-[#c9a768] candle" />
                <span>{isCreating ? 'Inscribir Nuevo Lore al Códice' : `Editando Tomo: ${selectedEntry?.title}`}</span>
              </h3>
              <div className="flex items-center space-x-2.5">
                <button
                  onClick={() => {
                    setIsCreating(false);
                    setIsEditing(false);
                  }}
                  className="btn-medieval !py-1.5 !px-3 !text-xs"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleSave}
                  className="btn-gold !py-1.5 !px-4 !text-xs font-semibold flex items-center space-x-1.5 shadow-lg"
                >
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Sellado Canónico</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-[#d8af62] block mb-1 font-decorative">Título / Nombre de Entrada</label>
                <input
                  type="text"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="Ej. Los Elfos Cristalinos o Filo-de-Eclipse..."
                  className="w-full bg-[#0d0a08] border-2 border-[#5a4229] rounded-xl px-3.5 py-2 text-sm text-[#ecd8b1] focus:outline-none focus:border-[#c9a768] shadow-inner font-serif"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#d8af62] block mb-1 font-decorative">Categoría del Códice</label>
                <select
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value as any)}
                  className="w-full bg-[#0d0a08] border-2 border-[#5a4229] rounded-xl px-3.5 py-2 text-sm text-[#ecd8b1] focus:outline-none focus:border-[#c9a768] shadow-inner font-serif"
                >
                  {categories.filter(c => c.id !== 'all').map(c => (
                    <option key={c.id} value={c.id} className="bg-[#17110d] text-[#e6c892]">{c.icon} {c.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-[#d8af62] block mb-1 font-decorative">Resumen Breve (Para Indexación rápida del Oráculo)</label>
              <input
                type="text"
                value={formSummary}
                onChange={(e) => setFormSummary(e.target.value)}
                placeholder="Ej. Raza mutada tras el Primer Eclipse, habitantes de Val-Vaelor..."
                className="w-full bg-[#0d0a08] border-2 border-[#5a4229] rounded-xl px-3.5 py-2 text-xs text-[#ecd8b1] focus:outline-none focus:border-[#c9a768] shadow-inner font-serif italic"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-[#d8af62] block mb-1 font-decorative">Contenido Canónico y Atributos Legendarios (Markdown)</label>
              <textarea
                value={formContent}
                onChange={(e) => setFormContent(e.target.value)}
                rows={12}
                className="w-full bg-[#0d0a08] border-2 border-[#5a4229] rounded-xl p-3.5 text-sm font-mono text-[#ecd8b1] focus:outline-none focus:border-[#c9a768] leading-relaxed shadow-inner"
                placeholder="Escribe el lore detallado y las mecánicas legendarias aquí..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="text-xs font-semibold text-[#d8af62] block mb-1 font-decorative">Etiquetas de Búsqueda (separadas por coma)</label>
                <input
                  type="text"
                  value={formTags}
                  onChange={(e) => setFormTags(e.target.value)}
                  placeholder="canon, magia, facción, drak-kalon"
                  className="w-full bg-[#0d0a08] border-2 border-[#5a4229] rounded-xl px-3.5 py-2 text-xs text-[#ecd8b1] focus:outline-none focus:border-[#c9a768] shadow-inner font-serif"
                />
              </div>
              <div className="flex items-center space-x-3 pt-5">
                <input
                  type="checkbox"
                  id="secretCheckbox"
                  checked={formSecret}
                  onChange={(e) => setFormSecret(e.target.checked)}
                  className="w-4 h-4 rounded text-[#c9a768] focus:ring-[#c9a768] bg-[#0d0a08] border-[#5a4229]"
                />
                <label htmlFor="secretCheckbox" className="text-xs text-[#baa27d] cursor-pointer italic font-serif">
                  🔒 Marcar como <strong className="text-[#e6c892]">Lore Secreto</strong> (Solo revelado en actos finales o misiones legendarias)
                </label>
              </div>
            </div>
          </div>
        ) : selectedEntry ? (
          /* View Entry details */
          <div className="space-y-6 font-serif">
            
            {/* Entry Header */}
            <div className="flex items-start justify-between pb-4 border-b-2 border-[#5a4229]">
              <div className="space-y-1.5">
                <div className="flex items-center space-x-2">
                  <span className="text-xs bg-[#17110d] border border-[#8c673b] text-[#f1d49a] px-2.5 py-0.5 rounded-md font-mono uppercase tracking-wider font-bold">
                    {selectedEntry.category.replace('_', ' ')}
                  </span>
                  {selectedEntry.isSecret && (
                    <span className="text-xs bg-[#3d291c] border border-[#c9a768] text-[#f1d49a] px-2.5 py-0.5 rounded-md font-mono flex items-center space-x-1 candle">
                      <Lock className="w-3.5 h-3.5 text-[#d8af62]" />
                      <span>Lore Secreto</span>
                    </span>
                  )}
                </div>
                <h2 className="font-decorative font-bold text-xl sm:text-2xl text-[#e6c892]">
                  {selectedEntry.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#baa27d] italic font-serif">
                  {selectedEntry.summary}
                </p>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleStartEdit(selectedEntry)}
                  className="btn-medieval !p-2"
                  title="Editar esta entrada del Códice"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    if (confirm(`¿Estás seguro de eliminar el códice: "${selectedEntry.title}"?`)) {
                      onDeleteEntry(selectedEntry.id);
                    }
                  }}
                  className="p-2 bg-[#2b170f] hover:bg-[#3d291c] border border-[#8c673b] text-[#f1d49a] rounded-xl transition-all shadow-md"
                  title="Destruir del Códice"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Entry Markdown Content */}
            <div className="prose prose-invert max-w-none parchment p-6 rounded-2xl border-2 border-[#7a5734] leading-relaxed text-sm text-[#24170d] font-serif shadow-inner">
              <ReactMarkdown>{selectedEntry.content}</ReactMarkdown>
            </div>

            {/* Tags and Metadata Footer */}
            <div className="flex flex-wrap items-center justify-between pt-4 border-t-2 border-[#5a4229] text-xs text-[#baa27d] gap-2 font-serif italic">
              <div className="flex items-center space-x-1.5 flex-wrap gap-1">
                <Tag className="w-3.5 h-3.5 text-[#c9a768] candle" />
                {selectedEntry.tags.map((t, idx) => (
                  <span key={idx} className="bg-[#17110d] px-2 py-0.5 rounded border border-[#8c673b] text-[#f1d49a] font-mono text-[11px] font-bold">
                    #{t}
                  </span>
                ))}
              </div>
              <div className="flex items-center space-x-2 font-mono text-[11px] text-[#8f6b47]">
                <Clock className="w-3.5 h-3.5 text-[#c9a768]" />
                <span>Inscrito: {new Date(selectedEntry.updatedAt).toLocaleString()}</span>
              </div>
            </div>

          </div>
        ) : (
          <div className="h-full flex items-center justify-center text-center text-[#9c8263] text-sm font-serif italic">
            Selecciona una entrada del índice izquierdo o inscribe un nuevo tomo.
          </div>
        )}

      </div>

    </div>
  );
};
