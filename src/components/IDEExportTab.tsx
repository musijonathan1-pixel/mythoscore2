import React, { useState } from 'react';
import { 
  Code2, 
  Download, 
  Copy, 
  Check, 
  Terminal, 
  ShieldCheck, 
  FolderDown, 
  FileCode, 
  FileText, 
  RefreshCw,
  Sparkles,
  Server,
  Zap
} from 'lucide-react';
import { LoreEntry, MemoryLog } from '../types';
import { exportIDEConfiguration } from '../services/api';

interface IDEExportTabProps {
  loreEntries: LoreEntry[];
  memoryLogs: MemoryLog[];
}

export const IDEExportTab: React.FC<IDEExportTabProps> = ({
  loreEntries,
  memoryLogs
}) => {
  const [format, setFormat] = useState<'mcp_json' | 'cursor_rules' | 'markdown_vault'>('mcp_json');
  const [exportedContent, setExportedContent] = useState<string>('');
  const [fileName, setFileName] = useState<string>('aetheria-mcp-config.json');
  const [description, setDescription] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const handleGenerateExport = async (targetFormat: 'mcp_json' | 'cursor_rules' | 'markdown_vault') => {
    setFormat(targetFormat);
    setIsLoading(true);
    setCopied(false);
    try {
      const res = await exportIDEConfiguration(loreEntries, memoryLogs, targetFormat);
      setExportedContent(res.content);
      setFileName(res.fileName);
      setDescription(res.description);
    } catch (err: any) {
      alert(`Error al generar exportación: ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (!exportedContent) return;
    navigator.clipboard.writeText(exportedContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadFile = () => {
    if (!exportedContent) return;
    const blob = new Blob([exportedContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Generate default on mount
  React.useEffect(() => {
    handleGenerateExport('mcp_json');
  }, [loreEntries, memoryLogs]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-8.5rem)] overflow-y-auto">
      
      {/* Left Column: Explanation & Format selector */}
      <div className="lg:col-span-4 panel p-6 flex flex-col justify-between space-y-6 shadow-2xl relative font-serif">
        <div className="corner-rivet top-3 left-3" />
        <div className="corner-rivet top-3 right-3" />
        
        <div className="space-y-4">
          <div className="flex items-center space-x-3 pb-3 border-b-2 border-[#5a4229]">
            <div className="p-2.5 rounded-lg bg-[#3d291c] border border-[#8c673b] text-[#f1d49a] candle shadow-lg">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-decorative font-bold text-[#e6c892] text-base">MCP & Exportación IDE</h3>
              <p className="text-xs text-[#baa27d] italic font-serif">Sincroniza con tu entorno local offline</p>
            </div>
          </div>

          <p className="text-xs text-[#24170d] leading-relaxed parchment p-3.5 rounded-xl border-2 border-[#7a5734] italic font-serif shadow-inner">
            Para que tu IA en tu editor de código (VS Code, Cursor o Windsurf) acceda a tu lore y reglas sin latencia ni dependencias de nube, genera tu archivo de configuración o servidor local MCP.
          </p>

          <div className="space-y-2.5 pt-2">
            <label className="text-xs font-semibold text-[#d8af62] block font-decorative">Formato de Sincronización</label>
            
            <button
              onClick={() => handleGenerateExport('mcp_json')}
              className={`w-full text-left p-3.5 rounded-xl border-2 transition-all flex items-center justify-between ${
                format === 'mcp_json'
                  ? 'bg-[#3d291c] border-[#c9a768] text-[#f1d49a] shadow-md candle'
                  : 'leather border-[#5a4229] text-[#baa27d] hover:border-[#8c673b] hover:text-[#e6c892]'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <Server className="w-4 h-4 text-[#c9a768] flex-shrink-0" />
                <div>
                  <div className="font-bold text-xs text-[#e6c892] font-decorative">Servidor MCP (Model Context Protocol)</div>
                  <div className="text-[10px] text-[#9c8263] italic">Para mcp.json en VS Code / Cursor / Windsurf</div>
                </div>
              </div>
              <span className="text-[10px] font-mono bg-[#17110d] px-2 py-0.5 rounded border border-[#8c673b] text-[#f1d49a] font-bold">JSON</span>
            </button>

            <button
              onClick={() => handleGenerateExport('cursor_rules')}
              className={`w-full text-left p-3.5 rounded-xl border-2 transition-all flex items-center justify-between ${
                format === 'cursor_rules'
                  ? 'bg-[#3d291c] border-[#c9a768] text-[#f1d49a] shadow-md candle'
                  : 'leather border-[#5a4229] text-[#baa27d] hover:border-[#8c673b] hover:text-[#e6c892]'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <FileCode className="w-4 h-4 text-[#c9a768] flex-shrink-0" />
                <div>
                  <div className="font-bold text-xs text-[#e6c892] font-decorative">Reglas del IDE (.cursorrules)</div>
                  <div className="text-[10px] text-[#9c8263] italic">Adopción instantánea del canon por la IA de Cursor</div>
                </div>
              </div>
              <span className="text-[10px] font-mono bg-[#17110d] px-2 py-0.5 rounded border border-[#8c673b] text-[#f1d49a] font-bold">RULES</span>
            </button>

            <button
              onClick={() => handleGenerateExport('markdown_vault')}
              className={`w-full text-left p-3.5 rounded-xl border-2 transition-all flex items-center justify-between ${
                format === 'markdown_vault'
                  ? 'bg-[#3d291c] border-[#c9a768] text-[#f1d49a] shadow-md candle'
                  : 'leather border-[#5a4229] text-[#baa27d] hover:border-[#8c673b] hover:text-[#e6c892]'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <FileText className="w-4 h-4 text-[#c9a768] flex-shrink-0" />
                <div>
                  <div className="font-bold text-xs text-[#e6c892] font-decorative">Bóveda Códice Completo (Markdown)</div>
                  <div className="text-[10px] text-[#9c8263] italic">Consolidado para Obsidian o tu carpeta local</div>
                </div>
              </div>
              <span className="text-[10px] font-mono bg-[#17110d] px-2 py-0.5 rounded border border-[#8c673b] text-[#f1d49a] font-bold">MD</span>
            </button>
          </div>
        </div>

        <div className="bg-[#17110d] border border-[#8c673b] p-3 rounded-xl text-[11px] text-[#f1d49a] font-serif italic flex items-center space-x-2 shadow-inner">
          <ShieldCheck className="w-4 h-4 text-[#228b22] flex-shrink-0" />
          <span>
            <strong className="text-[#e6c892]">Privacidad y Latencia Cero:</strong> Todos tus datos de lore se ejecutan localmente en tu IDE sin pasar por servidores ajenos.
          </span>
        </div>

      </div>

      {/* Right Column: Code Viewer & Actions */}
      <div className="lg:col-span-8 panel p-6 flex flex-col justify-between overflow-hidden space-y-4 shadow-2xl relative font-serif">
        <div className="corner-rivet top-3 left-3" />
        <div className="corner-rivet top-3 right-3" />
        
        <div className="flex items-center justify-between pb-3 border-b-2 border-[#5a4229]">
          <div>
            <h3 className="font-decorative font-bold text-[#e6c892] text-sm flex items-center space-x-2">
              <Terminal className="w-4 h-4 text-[#c9a768] candle" />
              <span>Códice Generado: <code className="text-[#f1d49a] bg-[#17110d] px-2 py-0.5 rounded border border-[#8c673b]">{fileName}</code></span>
            </h3>
            <p className="text-xs text-[#baa27d] mt-1 italic font-serif">{description}</p>
          </div>

          <div className="flex items-center space-x-2.5">
            <button
              onClick={handleCopy}
              disabled={!exportedContent}
              className="btn-medieval !py-1.5 !px-3 !text-xs flex items-center space-x-1.5"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#228b22]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? '¡Copiado!' : 'Copiar Códice'}</span>
            </button>
            <button
              onClick={handleDownloadFile}
              disabled={!exportedContent}
              className="btn-gold !py-1.5 !px-4 !text-xs font-semibold flex items-center space-x-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Descargar Archivo</span>
            </button>
          </div>
        </div>

        {/* Code Box */}
        <div className="flex-1 bg-[#0d0a08] border-2 border-[#5a4229] rounded-2xl p-4 overflow-auto font-mono text-xs text-[#ecd8b1] leading-relaxed shadow-inner">
          {isLoading ? (
            <div className="h-full flex items-center justify-center space-x-2 text-[#baa27d] font-serif italic">
              <RefreshCw className="w-5 h-5 animate-spin text-[#c9a768]" />
              <span>Empaquetando tu bóveda de lore y reglas...</span>
            </div>
          ) : (
            <pre className="whitespace-pre-wrap font-mono text-[11px] text-[#f1d49a]">{exportedContent}</pre>
          )}
        </div>

        {/* Instruction Footer */}
        <div className="bg-[#17110d] p-3 rounded-xl border border-[#8c673b] flex items-center justify-between text-xs text-[#baa27d] font-serif italic shadow-inner">
          <span className="flex items-center space-x-1.5">
            <Zap className="w-3.5 h-3.5 text-[#c9a768] candle" />
            <span>Sincronizado con tus <strong className="text-[#e6c892]">{loreEntries.length} entradas</strong> y <strong className="text-[#e6c892]">{memoryLogs.filter(m => m.active).length} reglas activas</strong>.</span>
          </span>
          <span className="font-mono font-bold text-[#f1d49a]">MCP Protocol v2.0</span>
        </div>

      </div>

    </div>
  );
};
