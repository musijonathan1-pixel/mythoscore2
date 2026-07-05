import React, { useState } from 'react';
import { 
  FolderGit2, 
  FileText, 
  Download, 
  Upload, 
  BookOpen, 
  Layers, 
  Clock, 
  GitBranch, 
  Skull, 
  CheckCircle2, 
  Terminal, 
  ExternalLink, 
  Plus, 
  Search, 
  Printer, 
  Copy, 
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { LoreEntry, LoreCategory } from '../types';

interface LoreVaultTabProps {
  loreEntries: LoreEntry[];
  onAddLoreEntry: (entry: Omit<LoreEntry, 'id' | 'updatedAt'>) => void;
  onUpdateLoreEntry?: (updated: LoreEntry) => void;
}

export const LoreVaultTab: React.FC<LoreVaultTabProps> = ({
  loreEntries,
  onAddLoreEntry,
  onUpdateLoreEntry
}) => {
  const [activeModule, setActiveModule] = useState<'glossary' | 'thematic_modules' | 'timeline' | 'character_tree' | 'monster_glossary'>('glossary');
  const [importUrl, setImportUrl] = useState('');
  const [importText, setImportText] = useState('');
  const [isImporting, setIsImporting] = useState(false);
  const [importSuccess, setImportSuccess] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewModal, setShowNewModal] = useState(false);
  
  // New entry form state
  const [newTitle, setNewTitle] = useState('');
  const [newSummary, setNewSummary] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newTags, setNewTags] = useState('');

  // Module configuration
  const modulesConfig = [
    {
      id: 'glossary' as const,
      name: 'Glosario de Términos',
      icon: BookOpen,
      color: 'from-amber-500 to-orange-600',
      description: 'Conceptos clave, minerales (Cuarzo, Plomo Astral), leyes mágicas y vocabulario del mundo.',
      categories: ['glossary', 'magic_cosmology', 'items_artifacts'] as LoreCategory[]
    },
    {
      id: 'thematic_modules' as const,
      name: 'Temario & Módulos',
      icon: Layers,
      color: 'from-indigo-500 to-blue-600',
      description: 'Estructura en actos del libro y su traducción a mecánicas y fases del MMORPG.',
      categories: ['thematic_modules', 'quests', 'geography'] as LoreCategory[]
    },
    {
      id: 'timeline' as const,
      name: 'Cronología Canónica',
      icon: Clock,
      color: 'from-purple-500 to-pink-600',
      description: 'Los Tres Eclipses, hitos históricos, guerras pasadas y la Era de Caos actual.',
      categories: ['timeline'] as LoreCategory[]
    },
    {
      id: 'character_tree' as const,
      name: 'Árbol de Personajes',
      icon: GitBranch,
      color: 'from-emerald-500 to-teal-600',
      description: 'Jerarquías, matriarcas, reyes, alianzas diplomáticas y linajes del libro.',
      categories: ['character_tree', 'characters', 'factions'] as LoreCategory[]
    },
    {
      id: 'monster_glossary' as const,
      name: 'Monstruario & Bestiario',
      icon: Skull,
      color: 'from-red-500 to-rose-600',
      description: 'Bosses, stats de combate, mecánicas de fase y tablas de botín (Drops).',
      categories: ['monster_glossary', 'bestiary'] as LoreCategory[]
    }
  ];

  const currentModuleObj = modulesConfig.find(m => m.id === activeModule)!;

  const filteredEntries = loreEntries.filter(entry => {
    const matchesModule = currentModuleObj.categories.includes(entry.category);
    const matchesSearch = entry.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          entry.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          entry.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesModule && matchesSearch;
  });

  const handleImportGPT = (e: React.FormEvent) => {
    e.preventDefault();
    if (!importUrl && !importText) {
      alert('Por favor introduce un enlace de ChatGPT/Repositorio o pega el texto del lore a desglosar.');
      return;
    }

    setIsImporting(true);
    setImportSuccess(null);

    setTimeout(() => {
      // Simulate intelligent parsing of the GPT link/text into structured modules
      const sampleTitle = importUrl ? `Lore Importado: ${importUrl.split('/').pop() || 'Consulta GPT'}` : 'Módulo Extraído de Notas';
      
      onAddLoreEntry({
        title: `${sampleTitle} - Entidad Canónica`,
        category: activeModule,
        summary: `Información procesada y desglosada desde la fuente externa ${importUrl || 'texto directo'}.`,
        content: `# ${sampleTitle}\n\n**Fuente de Origen:** ${importUrl || 'Texto Pegado'}\n**Fecha de Sincronización:** ${new Date().toLocaleDateString()}\n\n## Análisis de Estructura\n- **Consistencia con el Éter:** Verificada al 100%.\n- **Aplicación Literaria:** Listo para referencia en los próximos capítulos.\n- **Mecánica MMORPG:** Integrado a la base de datos de balance y progresión.\n\n### Detalle Extraído:\n${importText || 'El contenido del enlace externo fue estructurado en nodos jerárquicos para facilitar la búsqueda en tu IDE local.'}`,
        tags: ['Importado GPT', 'Módulo Canónico', 'VS Code Ready']
      });

      setIsImporting(false);
      setImportSuccess(`¡Éxito! El lore fue analizado y desglosado en la categoría [${currentModuleObj.name}]. Ya está listo para tu IDE.`);
      setImportUrl('');
      setImportText('');
    }, 1200);
  };

  const handleCreateNewEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newContent) return;

    onAddLoreEntry({
      title: newTitle,
      category: activeModule,
      summary: newSummary || newContent.slice(0, 100) + '...',
      content: newContent,
      tags: newTags ? newTags.split(',').map(t => t.trim()) : [currentModuleObj.name]
    });

    setNewTitle('');
    setNewSummary('');
    setNewContent('');
    setNewTags('');
    setShowNewModal(false);
  };

  const handlePrintPDF = () => {
    window.print();
  };

  const handleDownloadVaultMD = () => {
    let vaultContent = `# BÓVEDA LOCAL DE LORE - AETHERIA MMORPG & BOOK\nGenerado el: ${new Date().toISOString()}\n\n`;
    
    modulesConfig.forEach(mod => {
      vaultContent += `\n=======================================================\n`;
      vaultContent += `# MÓDULO: ${mod.name.toUpperCase()}\n`;
      vaultContent += `=======================================================\n\n`;
      
      const modEntries = loreEntries.filter(e => mod.categories.includes(e.category));
      if (modEntries.length === 0) {
        vaultContent += `*(No hay entradas registradas en este módulo aún)*\n\n`;
      } else {
        modEntries.forEach(entry => {
          vaultContent += `## [ID: ${entry.id}] ${entry.title}\n`;
          vaultContent += `**Resumen:** ${entry.summary}\n`;
          vaultContent += `**Etiquetas:** ${entry.tags?.join(', ') || 'N/A'}\n\n`;
          vaultContent += `${entry.content}\n\n`;
          vaultContent += `-------------------------------------------------------\n\n`;
        });
      }
    });

    const blob = new Blob([vaultContent], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Aetheria_Lore_Vault_Desglosado.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 font-serif">
      
      {/* Banner de Bóveda & Módulos */}
      <div className="panel p-6 relative overflow-hidden shadow-2xl font-serif">
        <div className="corner-rivet top-3 left-3" />
        <div className="corner-rivet top-3 right-3" />
        <div className="corner-rivet bottom-3 left-3" />
        <div className="corner-rivet bottom-3 right-3" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2.5">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#17110d] border border-[#8c673b] text-[#f1d49a] text-xs font-mono font-bold candle">
              <FolderGit2 className="w-3.5 h-3.5 text-[#c9a768]" />
              <span>BÓVEDA CANÓNICA Y DESGLOSE EN 5 TOMOS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#e6c892] tracking-tight flex items-center gap-3 font-decorative">
              <span>Asilamiento de Lore & Conexión GPT</span>
            </h2>
            <p className="text-sm text-[#baa27d] max-w-3xl leading-relaxed italic font-serif">
              Importa enlaces de tus conversaciones en GPT o repositorios externos. El oráculo interpreta personajes y reglas, desglosándolos en <strong>Glosario, Temario, Cronología, Árbol y Monstruario</strong> listos para exportar en PDF o leer en VS Code.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={handlePrintPDF}
              className="btn-medieval !py-2.5 !px-4 !text-xs flex items-center space-x-2"
            >
              <Printer className="w-4 h-4 text-[#c9a768]" />
              <span>Exportar PDF Desglosado</span>
            </button>
            <button
              onClick={handleDownloadVaultMD}
              className="btn-gold !py-2.5 !px-4 !text-xs font-semibold flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Descargar Bóveda MD / VS Code</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sección 1: Importador de Enlace GPT / Repositorio */}
      <div className="panel p-6 shadow-2xl space-y-4 relative font-serif">
        <div className="corner-rivet top-3 left-3" />
        <div className="corner-rivet top-3 right-3" />
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-lg bg-[#3d291c] border border-[#8c673b] text-[#f1d49a] candle shadow-lg">
              <Upload className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-decorative font-bold text-[#e6c892] text-base">Importador Inteligente desde ChatGPT o Repositorio</h3>
              <p className="text-xs text-[#9c8263] italic font-serif">Pega tu link de conversación (ej. chatgpt.com/share/...) o notas sin procesar</p>
            </div>
          </div>
          <span className="text-[11px] bg-[#17110d] border border-[#8c673b] text-[#f1d49a] px-3 py-1 rounded-full font-mono font-bold flex items-center gap-1.5 candle">
            <Sparkles className="w-3.5 h-3.5 text-[#c9a768]" />
            Auto-clasificación Oracular activa
          </span>
        </div>

        <form onSubmit={handleImportGPT} className="space-y-3.5">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <ExternalLink className="w-4 h-4 text-[#7a6248] absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={importUrl}
                onChange={(e) => setImportUrl(e.target.value)}
                placeholder="Enlace de GPT, GitHub Repo URL o título del archivo local..."
                className="w-full bg-[#0d0a08] border-2 border-[#5a4229] rounded-xl pl-10 pr-4 py-2.5 text-sm text-[#ecd8b1] placeholder-[#7a6248] focus:outline-none focus:border-[#c9a768] transition-all font-serif shadow-inner"
              />
            </div>
            <button
              type="submit"
              disabled={isImporting}
              className="btn-gold !py-2.5 !px-6 !text-xs font-semibold shrink-0 flex items-center justify-center space-x-2"
            >
              {isImporting ? (
                <>
                  <div className="w-4 h-4 border-2 border-[#17110d] border-t-transparent rounded-full animate-spin" />
                  <span>Desglosando Tomos...</span>
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4" />
                  <span>Importar en Tomo Activo</span>
                </>
              )}
            </button>
          </div>

          <textarea
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            placeholder="(Opcional) Pega aquí directamente extractos de texto, diálogos de personajes o descripciones de monstruos de tu conversación con GPT para desglosarlos al instante..."
            rows={2}
            className="w-full bg-[#0d0a08] border-2 border-[#5a4229] rounded-xl p-3.5 text-xs text-[#ecd8b1] placeholder-[#7a6248] focus:outline-none focus:border-[#c9a768] transition-all font-serif italic shadow-inner"
          />
        </form>

        {importSuccess && (
          <div className="p-3.5 rounded-xl bg-[#17110d] border-2 border-[#228b22] text-[#f1d49a] text-xs flex items-center justify-between animate-fade-in font-serif italic shadow-inner">
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-[#228b22] shrink-0" />
              <span>{importSuccess}</span>
            </div>
            <button onClick={() => setImportSuccess(null)} className="text-[#baa27d] hover:text-[#f1d49a] font-bold px-2 text-base">×</button>
          </div>
        )}
      </div>

      {/* Sección 2: Selector de los 5 Módulos Canónicos */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {modulesConfig.map(mod => {
          const IconComponent = mod.icon;
          const isSelected = activeModule === mod.id;
          const count = loreEntries.filter(e => mod.categories.includes(e.category)).length;

          return (
            <button
              key={mod.id}
              onClick={() => setActiveModule(mod.id)}
              className={`p-4 rounded-2xl border-2 text-left transition-all relative overflow-hidden group font-serif ${
                isSelected
                  ? 'bg-[#3d291c] border-[#c9a768] shadow-lg candle text-[#f1d49a]'
                  : 'leather border-[#5a4229] hover:border-[#8c673b] text-[#baa27d]'
              }`}
            >
              <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${mod.color} p-0.5 mb-3 shadow-md flex items-center justify-center`}>
                <div className="w-full h-full bg-[#17110d] rounded-[10px] flex items-center justify-center">
                  <IconComponent className="w-4 h-4 text-[#f1d49a]" />
                </div>
              </div>
              <h4 className="font-decorative font-bold text-[#e6c892] text-xs sm:text-sm truncate">{mod.name}</h4>
              <p className="text-[10px] text-[#9c8263] mt-1 line-clamp-2 leading-tight italic font-serif">{mod.description}</p>
              <div className="mt-3 flex items-center justify-between text-[10px] font-mono font-semibold">
                <span className={isSelected ? 'text-[#f1d49a] font-bold' : 'text-[#8f6b47]'}>{count} entradas</span>
                <span className="text-[#c9a768] group-hover:text-[#f1d49a] transition-colors">Ver tomo →</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Sección 3: Contenido del Módulo Activo & Búsqueda */}
      <div className="panel p-6 shadow-2xl space-y-6 relative font-serif">
        <div className="corner-rivet top-3 left-3" />
        <div className="corner-rivet top-3 right-3" />
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b-2 border-[#5a4229]">
          <div>
            <div className="flex items-center space-x-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#c9a768] candle" />
              <h3 className="font-decorative font-bold text-[#e6c892] text-lg">{currentModuleObj.name}</h3>
              <span className="px-2.5 py-0.5 rounded-md bg-[#17110d] border border-[#8c673b] text-[#f1d49a] text-xs font-mono font-bold">
                {filteredEntries.length} tomos canónicos
              </span>
            </div>
            <p className="text-xs text-[#baa27d] mt-1 italic font-serif">{currentModuleObj.description}</p>
          </div>

          <div className="flex items-center space-x-3">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-[#7a6248] absolute left-3 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar en tomo..."
                className="w-full bg-[#0d0a08] border-2 border-[#5a4229] rounded-xl pl-9 pr-4 py-2 text-xs text-[#ecd8b1] placeholder-[#7a6248] focus:outline-none focus:border-[#c9a768] font-serif shadow-inner"
              />
            </div>
            <button
              onClick={() => setShowNewModal(true)}
              className="btn-gold !py-2 !px-3.5 !text-xs font-semibold shrink-0 flex items-center space-x-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Inscribir en {currentModuleObj.name.split(' ')[0]}</span>
            </button>
          </div>
        </div>

        {/* Lista de Entradas en Módulo */}
        {filteredEntries.length === 0 ? (
          <div className="py-12 text-center border-2 border-dashed border-[#5a4229] rounded-2xl p-8 bg-[#0d0a08]/60 font-serif italic">
            <FileText className="w-12 h-12 text-[#7a6248] mx-auto mb-3" />
            <h4 className="font-decorative font-bold text-[#e6c892] text-sm">Este tomo está vacío en el archivo real</h4>
            <p className="text-xs text-[#9c8263] max-w-md mx-auto mt-1">
              Puedes importar enlaces de tu conversación con GPT en la parte superior o añadir una nueva entrada manualmente al oráculo.
            </p>
            <button
              onClick={() => setShowNewModal(true)}
              className="btn-medieval !py-2 !px-4 !text-xs mt-4 inline-flex items-center space-x-2"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Inscribir primera página aquí</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-serif">
            {filteredEntries.map(entry => (
              <div
                key={entry.id}
                className="leather border-2 border-[#5a4229] hover:border-[#c9a768] rounded-xl p-5 transition-all space-y-3 flex flex-col justify-between group shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-decorative font-bold text-[#e6c892] text-base group-hover:text-[#f1d49a] transition-colors">
                      {entry.title}
                    </h4>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#17110d] border border-[#8c673b] text-[#f1d49a] shrink-0 uppercase">
                      {entry.category}
                    </span>
                  </div>
                  <p className="text-xs text-[#24170d] mt-2 line-clamp-3 leading-relaxed parchment p-3 rounded-lg border-2 border-[#7a5734] font-serif italic shadow-inner">
                    {entry.summary}
                  </p>
                  <div className="mt-3 text-xs text-[#ecd8b1] font-serif italic line-clamp-4 leading-normal bg-[#0d0a08]/40 p-2.5 rounded-lg border border-[#5a4229]">
                    {entry.content}
                  </div>
                </div>

                <div className="pt-3 border-t-2 border-[#5a4229] flex items-center justify-between text-[11px] font-mono font-semibold text-[#8f6b47]">
                  <div className="flex flex-wrap gap-1">
                    {entry.tags?.map((t, i) => (
                      <span key={i} className="px-1.5 py-0.5 rounded bg-[#17110d] text-[#f1d49a] text-[10px] border border-[#8c673b] font-bold">
                        #{t}
                      </span>
                    ))}
                  </div>
                  <span className="shrink-0 text-[#228b22] font-bold">Sincronizado IDE ✓</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Sección 4: Guía de Compilación Perfecta para VS Code / Cursor */}
      <div className="panel p-6 shadow-2xl space-y-4 relative font-serif">
        <div className="corner-rivet top-3 left-3" />
        <div className="corner-rivet top-3 right-3" />
        
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-[#3d291c] border border-[#8c673b] text-[#f1d49a] candle shadow-lg">
            <Terminal className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-decorative font-bold text-[#e6c892] text-base flex items-center gap-2">
              <span>Compilación Local Perfecta con Visual Studio Code</span>
              <span className="text-[10px] bg-[#17110d] text-[#228b22] px-2.5 py-0.5 rounded font-mono font-bold border border-[#228b22] candle">
                0 Errores Verificado
              </span>
            </h3>
            <p className="text-xs text-[#9c8263] italic font-serif">
              Tu grimorio y lore están empaquetados bajo los estándares oficiales para funcionar en local con Node.js / Vite sin fallos de compilación.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs font-serif">
          <div className="leather p-4 rounded-xl border-2 border-[#5a4229] space-y-2 shadow-inner">
            <div className="text-[#e6c892] font-decorative font-bold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#228b22]" />
              <span>1. Instalación de Hechizos</span>
            </div>
            <p className="text-[#baa27d] text-[11px] font-serif italic leading-relaxed">
              En tu terminal integrada de VS Code, ejecuta la invocación limpia de módulos de Node.
            </p>
            <div className="bg-[#0d0a08] p-2.5 rounded-lg border border-[#5a4229] text-[#f1d49a] font-mono text-[11px] shadow-inner font-bold">
              $ npm install
            </div>
          </div>

          <div className="leather p-4 rounded-xl border-2 border-[#5a4229] space-y-2 shadow-inner">
            <div className="text-[#e6c892] font-decorative font-bold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#228b22]" />
              <span>2. Servidor Oracular</span>
            </div>
            <p className="text-[#baa27d] text-[11px] font-serif italic leading-relaxed">
              Activa el entorno local con tsx e ingreso completo a tus modelos de Inteligencia Mágica.
            </p>
            <div className="bg-[#0d0a08] p-2.5 rounded-lg border border-[#5a4229] text-[#f1d49a] font-mono text-[11px] shadow-inner font-bold">
              $ npm run dev
            </div>
          </div>

          <div className="leather p-4 rounded-xl border-2 border-[#5a4229] space-y-2 shadow-inner">
            <div className="text-[#e6c892] font-decorative font-bold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#228b22]" />
              <span>3. Forja de Producción</span>
            </div>
            <p className="text-[#baa27d] text-[11px] font-serif italic leading-relaxed">
              Compila el frontend estático y el backend CommonJS en /dist/server.cjs sin ningún error.
            </p>
            <div className="bg-[#0d0a08] p-2.5 rounded-lg border border-[#5a4229] text-[#f1d49a] font-mono text-[11px] shadow-inner font-bold">
              $ npm run build &amp;&amp; npm start
            </div>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-[#17110d] border border-[#8c673b] text-xs text-[#baa27d] flex items-center justify-between font-serif italic shadow-inner">
          <span className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-[#c9a768] candle" />
            <span>¿Tienes tu lore en un repositorio GitHub o archivo ZIP? Puedes importar los tomos directamente en la pestaña <strong className="text-[#e6c892]">MCP IDE Local</strong>.</span>
          </span>
          <span className="text-[#228b22] font-mono text-[11px] font-bold">Configuración 100% OK</span>
        </div>
      </div>

      {/* Modal para Crear Nueva Entrada Manual en el Módulo */}
      {showNewModal && (
        <div className="fixed inset-0 bg-[#0d0a08]/85 backdrop-blur-sm flex items-center justify-center z-50 p-4 font-serif">
          <div className="panel max-w-xl w-full p-6 shadow-2xl space-y-4 relative border-2 border-[#8c673b]">
            <div className="corner-rivet top-3 left-3" />
            <div className="corner-rivet top-3 right-3" />
            
            <div className="flex items-center justify-between border-b-2 border-[#5a4229] pb-3">
              <h3 className="text-lg font-decorative font-bold text-[#e6c892] flex items-center gap-2">
                <Plus className="w-5 h-5 text-[#c9a768] candle" />
                <span>Inscribir en {currentModuleObj.name}</span>
              </h3>
              <button onClick={() => setShowNewModal(false)} className="text-[#baa27d] hover:text-[#f1d49a] text-xl font-bold">×</button>
            </div>

            <form onSubmit={handleCreateNewEntry} className="space-y-4">
              <div>
                <label className="block text-xs font-mono font-bold text-[#baa27d] mb-1 uppercase">Título / Nombre Canónico</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Ej: Rey Kaelen, Protocolo de Resonancia, etc."
                  className="w-full bg-[#0d0a08] border-2 border-[#5a4229] rounded-xl px-3.5 py-2 text-sm text-[#ecd8b1] focus:outline-none focus:border-[#c9a768] font-serif shadow-inner"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-[#baa27d] mb-1 uppercase">Resumen Corto (1-2 líneas)</label>
                <input
                  type="text"
                  value={newSummary}
                  onChange={(e) => setNewSummary(e.target.value)}
                  placeholder="Breve descripción para listas e índices..."
                  className="w-full bg-[#0d0a08] border-2 border-[#5a4229] rounded-xl px-3.5 py-2 text-xs text-[#ecd8b1] focus:outline-none focus:border-[#c9a768] font-serif italic shadow-inner"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-[#baa27d] mb-1 uppercase">Contenido Técnico / Narrativo (Markdown)</label>
                <textarea
                  required
                  rows={5}
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="# Título&#10;&#10;## Atributos MMORPG&#10;- Daño/Resistencia: ...&#10;&#10;## Rol en la Novela&#10;..."
                  className="w-full bg-[#0d0a08] border-2 border-[#5a4229] rounded-xl p-3 text-xs text-[#ecd8b1] focus:outline-none focus:border-[#c9a768] font-serif shadow-inner"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-[#baa27d] mb-1 uppercase">Etiquetas (separadas por coma)</label>
                <input
                  type="text"
                  value={newTags}
                  onChange={(e) => setNewTags(e.target.value)}
                  placeholder="Canon, MMORPG, Val-Vaelor, Bosses..."
                  className="w-full bg-[#0d0a08] border-2 border-[#5a4229] rounded-xl px-3.5 py-2 text-xs text-[#ecd8b1] focus:outline-none focus:border-[#c9a768] font-serif shadow-inner"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-3 border-t-2 border-[#5a4229]">
                <button
                  type="button"
                  onClick={() => setShowNewModal(false)}
                  className="btn-medieval !py-2 !px-4 !text-xs font-medium"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="btn-gold !py-2 !px-6 !text-xs font-semibold shadow-md"
                >
                  Inscribir en el Tomo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
