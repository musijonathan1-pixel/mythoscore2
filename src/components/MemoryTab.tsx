import React, { useState } from 'react';
import { 
  BrainCircuit, 
  Plus, 
  Trash2, 
  CheckCircle, 
  ShieldAlert, 
  Sparkles, 
  Sliders, 
  ToggleLeft, 
  ToggleRight, 
  Lightbulb, 
  Award,
  BookOpen
} from 'lucide-react';
import { MemoryLog } from '../types';

interface MemoryTabProps {
  memoryLogs: MemoryLog[];
  onAddMemory: (log: Omit<MemoryLog, 'id' | 'dateAdded'>) => void;
  onToggleMemory: (id: string) => void;
  onDeleteMemory: (id: string) => void;
}

export const MemoryTab: React.FC<MemoryTabProps> = ({
  memoryLogs,
  onAddMemory,
  onToggleMemory,
  onDeleteMemory
}) => {
  const [newRuleText, setNewRuleText] = useState('');
  const [newCategory, setNewCategory] = useState<'canon_rule' | 'user_preference' | 'style_guideline' | 'world_fact'>('canon_rule');

  const handleAdd = () => {
    if (!newRuleText.trim()) return;
    onAddMemory({
      category: newCategory,
      ruleText: newRuleText,
      source: 'user_taught',
      active: true,
      confidence: 100
    });
    setNewRuleText('');
  };

  const getCategoryBadge = (cat: string) => {
    switch (cat) {
      case 'canon_rule':
        return <span className="bg-purple-950 text-purple-300 border border-purple-600/50 px-2 py-0.5 rounded text-[10px] font-mono font-bold">🛡️ CANON ABSOLUTO</span>;
      case 'user_preference':
        return <span className="bg-indigo-950 text-indigo-300 border border-indigo-600/50 px-2 py-0.5 rounded text-[10px] font-mono">👤 PREFERENCIA DE AUTOR</span>;
      case 'style_guideline':
        return <span className="bg-amber-950/80 text-amber-300 border border-amber-600/50 px-2 py-0.5 rounded text-[10px] font-mono">✍️ ESTILO LITERARIO</span>;
      case 'world_fact':
        return <span className="bg-emerald-950 text-emerald-300 border border-emerald-600/50 px-2 py-0.5 rounded text-[10px] font-mono">🌍 HECHO DEL MMORPG</span>;
      default:
        return <span className="bg-slate-900 text-slate-300 px-2 py-0.5 rounded text-[10px] font-mono">REGLA</span>;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-8.5rem)] overflow-y-auto">
      
      {/* Left Column: Teach New Rule */}
      <div className="lg:col-span-4 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-6">
        
        <div className="space-y-4">
          <div className="flex items-center space-x-2 pb-3 border-b border-slate-800">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-purple-500/20">
              <BrainCircuit className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">Aprendizaje Continuo</h3>
              <p className="text-xs text-slate-400">Enseña reglas canónicas a tu Oráculo</p>
            </div>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/80 p-3 rounded-xl border border-slate-800/80">
            Tu asistente aprende automáticamente de tus correcciones y chats. Aquí puedes fijar reglas inquebrantables de lore o estilo que se inyectarán en cada consulta al LLM.
          </p>

          <div className="space-y-3 pt-2">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Tipo de Regla / Memoria</label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as any)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-purple-500"
              >
                <option value="canon_rule">🛡️ Regla de Canon Absoluto (Física/Magia)</option>
                <option value="user_preference">👤 Preferencia de Autor (Tono/Diplomacia)</option>
                <option value="style_guideline">✍️ Guideline de Redacción (Formato literario)</option>
                <option value="world_fact">🌍 Hecho del Videojuego MMORPG (Mecánicas)</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Descripción de la Regla o Hecho</label>
              <textarea
                value={newRuleText}
                onChange={(e) => setNewRuleText(e.target.value)}
                rows={5}
                placeholder="Ej. CANON ABSOLUTO: Nadie puede cruzar la Cripta de los Olvidados sin llevar un medallón de amatista de Val-Vaelor..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-purple-500 leading-relaxed"
              />
            </div>
          </div>
        </div>

        <button
          onClick={handleAdd}
          disabled={!newRuleText.trim()}
          className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium py-3 px-4 rounded-xl transition-all shadow-md shadow-purple-600/30 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed text-xs"
        >
          <Plus className="w-4 h-4" />
          <span>Inscribir en Memoria de la IA</span>
        </button>

      </div>

      {/* Right Column: Memory Logs Feed */}
      <div className="lg:col-span-8 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between overflow-hidden space-y-6">
        
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-purple-400" />
            <h3 className="font-bold text-white text-sm">Reglas Activas y Registro de Aprendizaje</h3>
          </div>
          <span className="text-xs bg-purple-950/80 border border-purple-600/40 text-purple-300 px-2.5 py-1 rounded-lg font-mono">
            {memoryLogs.filter(m => m.active).length} reglas activas
          </span>
        </div>

        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          {memoryLogs.length === 0 ? (
            <div className="text-center py-12 text-xs text-slate-500">
              No hay memorias o reglas inscritas aún.
            </div>
          ) : (
            memoryLogs.map((log) => (
              <div
                key={log.id}
                className={`p-4 rounded-2xl border transition-all flex items-start justify-between space-x-4 ${
                  log.active
                    ? 'bg-slate-950/90 border-slate-800 hover:border-purple-600/50 shadow-sm'
                    : 'bg-slate-950/40 border-slate-900 opacity-60'
                }`}
              >
                <div className="space-y-2 flex-1">
                  <div className="flex items-center space-x-2 flex-wrap gap-1">
                    {getCategoryBadge(log.category)}
                    <span className="text-[10px] text-slate-500 font-mono">
                      Origen: {log.source === 'user_taught' ? 'Enseñado por ti' : log.source === 'auto_inferred' ? 'Inferido del Chat' : 'Retroalimentación'}
                    </span>
                    <span className="text-[10px] text-emerald-400 font-mono flex items-center space-x-0.5">
                      <Award className="w-3 h-3" />
                      <span>{log.confidence}% confianza</span>
                    </span>
                  </div>

                  <p className={`text-xs sm:text-sm leading-relaxed ${log.active ? 'text-slate-200' : 'text-slate-500 line-through'}`}>
                    {log.ruleText}
                  </p>

                  <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono pt-1">
                    <span>Inscrito: {new Date(log.dateAdded).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-2 flex-shrink-0">
                  <button
                    onClick={() => onToggleMemory(log.id)}
                    className={`p-2 rounded-xl border transition-all text-xs ${
                      log.active
                        ? 'bg-purple-900/40 border-purple-600/50 text-purple-300 hover:bg-purple-800/60'
                        : 'bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-300'
                    }`}
                    title={log.active ? 'Desactivar regla' : 'Activar regla'}
                  >
                    {log.active ? <ToggleRight className="w-5 h-5 text-emerald-400" /> : <ToggleLeft className="w-5 h-5 text-slate-500" />}
                  </button>

                  <button
                    onClick={() => {
                      if (confirm('¿Eliminar esta memoria de aprendizaje?')) {
                        onDeleteMemory(log.id);
                      }
                    }}
                    className="p-2 bg-rose-950/60 hover:bg-rose-900 border border-rose-800/60 text-rose-300 rounded-xl transition-all"
                    title="Eliminar regla"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="bg-slate-950/90 border border-slate-800 p-3 rounded-xl text-[11px] text-slate-400 flex items-center space-x-2">
          <Lightbulb className="w-4 h-4 text-amber-400 flex-shrink-0" />
          <span>
            <strong>Nota de Privacidad:</strong> Estas reglas se consolidan junto a tus archivos locales y nunca se comparten con terceros para entrenar modelos públicos.
          </span>
        </div>

      </div>

    </div>
  );
};
