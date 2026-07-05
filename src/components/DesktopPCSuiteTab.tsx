import React, { useState } from 'react';
import { 
  Terminal, 
  Copy, 
  Check, 
  Download, 
  Monitor, 
  Github, 
  Cpu, 
  ShieldCheck, 
  Zap, 
  FileCode2, 
  AlertTriangle, 
  HelpCircle, 
  ExternalLink,
  Package,
  Layers,
  Sparkles
} from 'lucide-react';

export const DesktopPCSuiteTab: React.FC = () => {
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<'desktop_exe' | 'github_fix' | 'vscode_setup'>('desktop_exe');

  const handleCopy = (cmd: string, id: string) => {
    navigator.clipboard.writeText(cmd);
    setCopiedCmd(id);
    setTimeout(() => setCopiedCmd(null), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-fadeIn pb-12 font-serif">
      
      {/* HEADER BANNER */}
      <div className="panel p-6 sm:p-8 rounded-2xl relative overflow-hidden border-2 border-[#c9a768] shadow-2xl">
        <div className="corner-rivet top-3 left-3" />
        <div className="corner-rivet top-3 right-3" />
        <div className="corner-rivet bottom-3 left-3" />
        <div className="corner-rivet bottom-3 right-3" />

        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#c9a768]/10 via-transparent to-transparent pointer-events-none rounded-full blur-3xl" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center space-x-2 bg-[#17110d] px-3 py-1 rounded-full border border-[#8c673b] text-xs font-mono text-[#f1d49a]">
              <Monitor className="w-3.5 h-3.5 text-[#c9a768] candle animate-pulse" />
              <span>ELECTRON 34 DESKTOP SUITE & GIT WORKBENCH</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-decorative font-bold text-[#e6c892] tracking-wide">
              Forja de Software de Escritorio Nativo (.EXE) & Solución GitHub
            </h2>
            <p className="text-sm text-[#ecd8b1] leading-relaxed font-serif italic">
              Transforma tu Grimorio en una aplicación nativa de escritorio independiente, potente y conectada a internet, capaz de aprovechar toda la CPU/RAM de tu PC sin depender de un navegador. Además, soluciona aquí el problema de subida a GitHub.
            </p>
          </div>

          <div className="flex flex-wrap md:flex-col gap-2 shrink-0">
            <button
              onClick={() => setActiveSection('desktop_exe')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold font-mono transition-all flex items-center space-x-2 ${
                activeSection === 'desktop_exe'
                  ? 'btn-gold shadow-lg scale-105'
                  : 'btn-medieval hover:border-[#c9a768]'
              }`}
            >
              <Monitor className="w-4 h-4" />
              <span>1. Forjar .EXE de Escritorio</span>
            </button>
            <button
              onClick={() => setActiveSection('github_fix')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold font-mono transition-all flex items-center space-x-2 ${
                activeSection === 'github_fix'
                  ? 'btn-gold shadow-lg scale-105'
                  : 'btn-medieval hover:border-[#c9a768]'
              }`}
            >
              <Github className="w-4 h-4" />
              <span>2. Solución: ¿Por qué solo subió README?</span>
            </button>
            <button
              onClick={() => setActiveSection('vscode_setup')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold font-mono transition-all flex items-center space-x-2 ${
                activeSection === 'vscode_setup'
                  ? 'btn-gold shadow-lg scale-105'
                  : 'btn-medieval hover:border-[#c9a768]'
              }`}
            >
              <FileCode2 className="w-4 h-4" />
              <span>3. Guía Paso a Paso en VS Code</span>
            </button>
          </div>
        </div>
      </div>

      {/* SECTION 1: NATIVE DESKTOP BUILDER (.EXE / .APP) */}
      {activeSection === 'desktop_exe' && (
        <div className="space-y-6 animate-fadeIn">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="leather p-5 rounded-xl border-2 border-[#5a4229] space-y-2">
              <div className="flex items-center space-x-2 text-[#c9a768] font-decorative font-bold">
                <Cpu className="w-5 h-5 candle" />
                <span>Potencia Nativa de PC</span>
              </div>
              <p className="text-xs text-[#baa27d] italic leading-relaxed">
                Al compilar como software de escritorio, MythosCore ejecuta su servidor Node.js integrado y accede directamente a tu hardware sin las restricciones ni consumo extra de pestañas de Chrome.
              </p>
            </div>

            <div className="leather p-5 rounded-xl border-2 border-[#5a4229] space-y-2">
              <div className="flex items-center space-x-2 text-[#f1d49a] font-decorative font-bold">
                <ShieldCheck className="w-5 h-5 text-[#5e8f5a]" />
                <span>Sin Barras de Navegador</span>
              </div>
              <p className="text-xs text-[#baa27d] italic leading-relaxed">
                Ventana dedicada de sistema operativo con menú personalizado, soporte de pantalla completa inmersiva (F11) y apertura de enlaces externos en tu navegador web predeterminado.
              </p>
            </div>

            <div className="leather p-5 rounded-xl border-2 border-[#5a4229] space-y-2">
              <div className="flex items-center space-x-2 text-[#e6c892] font-decorative font-bold">
                <Zap className="w-5 h-5 text-[#c9a768]" />
                <span>Conexión Internet Total</span>
              </div>
              <p className="text-xs text-[#baa27d] italic leading-relaxed">
                El oráculo de escritorio se conecta instantáneamente a los modelos Gemini 2.5/3.5, Google Maps, Gmail OAuth y búsqueda web en vivo con máxima velocidad y menor latencia.
              </p>
            </div>
          </div>

          {/* MAIN COMMANDS GUIDE */}
          <div className="leather p-6 rounded-2xl border-2 border-[#8c673b] space-y-6 shadow-xl">
            <div className="border-b-2 border-[#5a4229] pb-4">
              <h3 className="text-lg font-decorative font-bold text-[#e6c892] flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-[#c9a768] candle" />
                <span>Comandos para Convertir en Software de Escritorio (Electron 34)</span>
              </h3>
              <p className="text-xs text-[#baa27d] italic mt-1 font-serif">
                Ya hemos configurado en tu código el archivo <strong className="text-[#f1d49a]">electron-main.cjs</strong> y los scripts de compilación en <strong className="text-[#f1d49a]">package.json</strong>. Solo ejecuta estos comandos en la terminal de VS Code en tu PC:
              </p>
            </div>

            <div className="space-y-4">
              {/* Command 1: Test live */}
              <div className="parchment p-4 rounded-xl border-2 border-[#7a5734] space-y-2 text-[#24170d] shadow-inner">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase font-mono text-[#8f6b47]">1. Probar en Vivo en Ventana Nativa de Escritorio</span>
                  <span className="text-[10px] bg-[#1a0f07] text-[#f1d49a] px-2 py-0.5 rounded font-mono font-bold">Modo Pruebas / Desarrollo</span>
                </div>
                <p className="text-xs italic text-[#3d291c]">
                  Compila tu proyecto y lanza inmediatamente una ventana nativa de escritorio en tu PC para verificar que todo se ve y funciona perfectamente:
                </p>
                <div className="flex items-center justify-between bg-[#0d0a08] p-3 rounded-lg border border-[#8c673b]">
                  <code className="text-xs font-mono text-[#7ee787] select-all">npm run desktop</code>
                  <button
                    onClick={() => handleCopy('npm run desktop', 'cmd_desktop')}
                    className="btn-gold !py-1 !px-2.5 !text-[11px] font-mono flex items-center space-x-1 shrink-0 ml-2"
                  >
                    {copiedCmd === 'cmd_desktop' ? <Check className="w-3.5 h-3.5 text-[#17110d]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedCmd === 'cmd_desktop' ? '¡Copiado!' : 'Copiar'}</span>
                  </button>
                </div>
              </div>

              {/* Command 2: Build EXE */}
              <div className="parchment p-4 rounded-xl border-2 border-[#7a5734] space-y-2 text-[#24170d] shadow-inner">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase font-mono text-[#8f6b47]">2. Generar Instalador .EXE para tu PC (Windows)</span>
                  <span className="text-[10px] bg-[#228b22] text-white px-2 py-0.5 rounded font-mono font-bold">Instalador Listo para Usar</span>
                </div>
                <p className="text-xs italic text-[#3d291c]">
                  Este comando creará una carpeta llamada <strong className="text-[#8d3526]">/release</strong> en tu proyecto con el instalador <strong className="font-mono">MythosCore Oraculo Setup.exe</strong> y un ejecutable portable para llevar en un USB:
                </p>
                <div className="flex items-center justify-between bg-[#0d0a08] p-3 rounded-lg border border-[#8c673b]">
                  <code className="text-xs font-mono text-[#7ee787] select-all">npm run build:win</code>
                  <button
                    onClick={() => handleCopy('npm run build:win', 'cmd_win')}
                    className="btn-gold !py-1 !px-2.5 !text-[11px] font-mono flex items-center space-x-1 shrink-0 ml-2"
                  >
                    {copiedCmd === 'cmd_win' ? <Check className="w-3.5 h-3.5 text-[#17110d]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedCmd === 'cmd_win' ? '¡Copiado!' : 'Copiar'}</span>
                  </button>
                </div>
              </div>

              {/* Command 3: All OS */}
              <div className="parchment p-4 rounded-xl border-2 border-[#7a5734] space-y-2 text-[#24170d] shadow-inner">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase font-mono text-[#8f6b47]">3. Generar para Mac (.dmg) o Linux (AppImage)</span>
                  <span className="text-[10px] bg-[#1a0f07] text-[#e6c892] px-2 py-0.5 rounded font-mono">Multi-plataforma</span>
                </div>
                <p className="text-xs italic text-[#3d291c]">
                  Si tú o tus coautores usan macOS o Linux, puedes usar los scripts específicos:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  <div className="flex items-center justify-between bg-[#0d0a08] p-2.5 rounded-lg border border-[#8c673b]">
                    <code className="text-xs font-mono text-[#e5c07b]">npm run build:mac</code>
                    <button onClick={() => handleCopy('npm run build:mac', 'cmd_mac')} className="text-xs text-[#c9a768] hover:text-[#fff] px-2">
                      {copiedCmd === 'cmd_mac' ? '✓' : 'Copiar'}
                    </button>
                  </div>
                  <div className="flex items-center justify-between bg-[#0d0a08] p-2.5 rounded-lg border border-[#8c673b]">
                    <code className="text-xs font-mono text-[#e5c07b]">npm run build:linux</code>
                    <button onClick={() => handleCopy('npm run build:linux', 'cmd_linux')} className="text-xs text-[#c9a768] hover:text-[#fff] px-2">
                      {copiedCmd === 'cmd_linux' ? '✓' : 'Copiar'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: WHY GITHUB ONLY UPLOADED README? */}
      {activeSection === 'github_fix' && (
        <div className="space-y-6 animate-fadeIn">
          
          <div className="panel p-6 rounded-2xl border-2 border-[#8d3526] space-y-4">
            <div className="flex items-start space-x-3">
              <div className="p-3 bg-[#3d1c15] rounded-xl border border-[#8d3526] shrink-0 text-[#ffb8a8]">
                <AlertTriangle className="w-6 h-6 candle" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-decorative font-bold text-[#e6c892]">
                  Diagnóstico: ¿Por qué cuando subiste a GitHub solo te cargó el archivo README?
                </h3>
                <p className="text-xs text-[#ecd8b1] leading-relaxed italic font-serif">
                  Esto es un clásico al iniciar en Git. Sucede por una de estas tres razones:
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="bg-[#17110d] p-4 rounded-xl border border-[#5a4229] space-y-1 text-xs">
                <strong className="text-[#f1d49a] block font-mono">Causa 1: Faltó "git add ."</strong>
                <p className="text-[#baa27d]">Al inicializar el repo local o al crear el commit, no añadiste las carpetas del proyecto al "stage" de Git, por lo que Git solo vio el README creado al inicio.</p>
              </div>
              <div className="bg-[#17110d] p-4 rounded-xl border border-[#5a4229] space-y-1 text-xs">
                <strong className="text-[#f1d49a] block font-mono">Causa 2: Carpeta anidada</strong>
                <p className="text-[#baa27d]">A veces descargamos el ZIP y abrimos la terminal una carpeta más arriba del código (donde solo está el README de presentación).</p>
              </div>
              <div className="bg-[#17110d] p-4 rounded-xl border border-[#5a4229] space-y-1 text-xs">
                <strong className="text-[#f1d49a] block font-mono">Causa 3: Drag & Drop en Web</strong>
                <p className="text-[#baa27d]">Si arrastraste archivos directamente a la página web de GitHub, GitHub tiene un límite de 100 archivos por arrastre e ignora carpetas ocultas.</p>
              </div>
            </div>
          </div>

          <div className="leather p-6 rounded-2xl border-2 border-[#8c673b] space-y-5 shadow-xl">
            <div className="border-b-2 border-[#5a4229] pb-3">
              <h4 className="text-base font-decorative font-bold text-[#e6c892]">
                Solución Definitiva (Paso a Paso en Terminal para Subir Todo el Proyecto)
              </h4>
              <p className="text-xs text-[#baa27d] italic font-serif mt-1">
                Abre la terminal dentro de tu carpeta del proyecto en VS Code y ejecuta exactamente esta secuencia de comandos para subir las 38+ librerías y todo el código:
              </p>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="bg-[#0d0a08] p-4 rounded-xl border border-[#5a4229] space-y-3">
                
                {/* Step 1 */}
                <div className="flex items-center justify-between border-b border-[#3d291c] pb-2">
                  <div>
                    <span className="text-[#baa27d] block text-[11px] font-serif italic">Paso 1: Añadir absolutamente todos los archivos y subcarpetas al stage:</span>
                    <code className="text-[#7ee787] font-bold text-sm">git add .</code>
                  </div>
                  <button onClick={() => handleCopy('git add .', 'git_1')} className="btn-medieval !py-1 !px-2.5 !text-xs">
                    {copiedCmd === 'git_1' ? '✓' : 'Copiar'}
                  </button>
                </div>

                {/* Step 2 */}
                <div className="flex items-center justify-between border-b border-[#3d291c] pb-2">
                  <div>
                    <span className="text-[#baa27d] block text-[11px] font-serif italic">Paso 2: Crear el commit empaquetando todo el código:</span>
                    <code className="text-[#7ee787] font-bold text-sm">git commit -m "🌌 Subiendo código completo v2.0 de MythosCore"</code>
                  </div>
                  <button onClick={() => handleCopy('git commit -m "🌌 Subiendo código completo v2.0 de MythosCore"', 'git_2')} className="btn-medieval !py-1 !px-2.5 !text-xs">
                    {copiedCmd === 'git_2' ? '✓' : 'Copiar'}
                  </button>
                </div>

                {/* Step 3 */}
                <div className="flex items-center justify-between border-b border-[#3d291c] pb-2">
                  <div>
                    <span className="text-[#baa27d] block text-[11px] font-serif italic">Paso 3: Asegurar que estás en la rama principal (main):</span>
                    <code className="text-[#7ee787] font-bold text-sm">git branch -M main</code>
                  </div>
                  <button onClick={() => handleCopy('git branch -M main', 'git_3')} className="btn-medieval !py-1 !px-2.5 !text-xs">
                    {copiedCmd === 'git_3' ? '✓' : 'Copiar'}
                  </button>
                </div>

                {/* Step 4 */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[#baa27d] block text-[11px] font-serif italic">Paso 4: Empujar a GitHub sobreescribiendo el viejo README:</span>
                    <code className="text-[#7ee787] font-bold text-sm">git push -u origin main</code>
                  </div>
                  <button onClick={() => handleCopy('git push -u origin main', 'git_4')} className="btn-medieval !py-1 !px-2.5 !text-xs">
                    {copiedCmd === 'git_4' ? '✓' : 'Copiar'}
                  </button>
                </div>

              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#17110d] border border-[#70502f] flex items-center justify-between text-xs text-[#ecd8b1]">
              <span className="italic font-serif">💡 <strong className="text-[#f1d49a]">¿Prefieres sin comandos?</strong> Descarga la aplicación gratuita <strong className="text-[#f1d49a]">GitHub Desktop</strong>, arrastra tu carpeta del proyecto allí, escribe una descripción y dale a "Publish / Push".</span>
              <a 
                href="https://desktop.github.com" 
                target="_blank" 
                rel="noreferrer" 
                className="btn-gold !py-1.5 !px-3 shrink-0 ml-4 font-bold flex items-center space-x-1"
              >
                <span>Descargar GitHub Desktop</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 3: STEP BY STEP VS CODE GUIDE */}
      {activeSection === 'vscode_setup' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="leather p-6 sm:p-8 rounded-2xl border-2 border-[#8c673b] space-y-6 shadow-xl">
            <div className="border-b-2 border-[#5a4229] pb-4">
              <h3 className="text-xl font-decorative font-bold text-[#e6c892] flex items-center space-x-2">
                <FileCode2 className="w-6 h-6 text-[#c9a768]" />
                <span>Paso a Paso Detallado para Visual Studio Code (Modo Completo)</span>
              </h3>
              <p className="text-xs text-[#baa27d] italic mt-1 font-serif">
                Sigue estos 4 pasos sencillos en tu PC para compilar el código fuente y tener control absoluto:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Step A */}
              <div className="parchment p-5 rounded-xl border-2 border-[#7a5734] space-y-3 text-[#24170d] shadow-inner relative">
                <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-[#8c673b] text-white font-mono font-bold flex items-center justify-center border-2 border-[#3d291c] shadow-lg">
                  1
                </div>
                <h4 className="font-decorative font-bold text-base text-[#1a0f07] pl-3">Abre la Carpeta en VS Code</h4>
                <p className="text-xs italic text-[#3d291c] leading-relaxed">
                  Descarga el código o clónalo de GitHub. En Visual Studio Code, ve al menú superior: <strong className="text-[#8d3526]">Archivo &gt; Abrir Carpeta... (Open Folder)</strong> y selecciona la carpeta <strong className="font-mono">mythoscore-main</strong>.
                </p>
              </div>

              {/* Step B */}
              <div className="parchment p-5 rounded-xl border-2 border-[#7a5734] space-y-3 text-[#24170d] shadow-inner relative">
                <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-[#8c673b] text-white font-mono font-bold flex items-center justify-center border-2 border-[#3d291c] shadow-lg">
                  2
                </div>
                <h4 className="font-decorative font-bold text-base text-[#1a0f07] pl-3">Abre la Terminal Integrada</h4>
                <p className="text-xs italic text-[#3d291c] leading-relaxed">
                  En el menú de VS Code, selecciona <strong className="text-[#8d3526]">Ver &gt; Terminal (View &gt; Terminal)</strong> o presiona la combinación de teclado <strong className="font-mono bg-[#e6c892] px-1 rounded">Ctrl + `</strong> o <strong className="font-mono bg-[#e6c892] px-1 rounded">Ctrl + ñ</strong>.
                </p>
              </div>

              {/* Step C */}
              <div className="parchment p-5 rounded-xl border-2 border-[#7a5734] space-y-3 text-[#24170d] shadow-inner relative">
                <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-[#228b22] text-white font-mono font-bold flex items-center justify-center border-2 border-[#3d291c] shadow-lg">
                  3
                </div>
                <h4 className="font-decorative font-bold text-base text-[#1a0f07] pl-3">Instala las Dependencias</h4>
                <p className="text-xs italic text-[#3d291c] leading-relaxed">
                  En la terminal que se abrió abajo, escribe este comando y presiona Enter para descargar React 19, Vite, Express, Tailwind y las librerías oficiales de IA:
                </p>
                <div className="flex items-center justify-between bg-[#0d0a08] p-2.5 rounded-lg border border-[#8c673b]">
                  <code className="text-xs font-mono text-[#7ee787]">npm install</code>
                  <button onClick={() => handleCopy('npm install', 'vs_inst')} className="btn-gold !py-1 !px-2.5 !text-[11px]">
                    {copiedCmd === 'vs_inst' ? '✓' : 'Copiar'}
                  </button>
                </div>
              </div>

              {/* Step D */}
              <div className="parchment p-5 rounded-xl border-2 border-[#7a5734] space-y-3 text-[#24170d] shadow-inner relative">
                <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-[#8d3526] text-white font-mono font-bold flex items-center justify-center border-2 border-[#3d291c] shadow-lg">
                  4
                </div>
                <h4 className="font-decorative font-bold text-base text-[#1a0f07] pl-3">Elige tu Modo: Web o Escritorio</h4>
                <p className="text-xs italic text-[#3d291c] leading-relaxed">
                  ¡Listo! Ahora decide cómo quieres iniciar tu grimorio literario:
                </p>
                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between bg-[#0d0a08] p-2 rounded border border-[#8c673b] text-xs">
                    <span className="text-[#f1d49a] font-mono">Modo Navegador (Dev):</span>
                    <code className="text-[#7ee787] font-mono">npm run dev</code>
                  </div>
                  <div className="flex items-center justify-between bg-[#0d0a08] p-2 rounded border border-[#8c673b] text-xs">
                    <span className="text-[#e5c07b] font-mono font-bold">Modo Escritorio (.EXE):</span>
                    <code className="text-[#7ee787] font-mono font-bold">npm run desktop</code>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* FOOTER CALL TO ACTION */}
      <div className="p-6 rounded-2xl bg-[#17110d] border-2 border-[#5a4229] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-[#3d291c] border border-[#8c673b] flex items-center justify-center text-[#f1d49a] shrink-0 font-bold">
            ⚡
          </div>
          <div>
            <h4 className="text-sm font-decorative font-bold text-[#e6c892]">¿Deseas conectar tu Clave API de Gemini en tu PC?</h4>
            <p className="text-xs text-[#baa27d] italic">Crea un archivo llamado <strong className="text-[#f1d49a]">.env</strong> en la raíz del proyecto y añade: <code className="font-mono bg-[#0d0a08] px-1.5 py-0.5 rounded text-[#7ee787]">GEMINI_API_KEY=tu_clave_aqui</code></p>
          </div>
        </div>
        <button
          onClick={() => setActiveSection('desktop_exe')}
          className="btn-gold !py-2.5 !px-5 font-bold text-xs shrink-0 shadow-lg flex items-center space-x-2"
        >
          <Monitor className="w-4 h-4" />
          <span>Ir a Forja de Escritorio</span>
        </button>
      </div>

    </div>
  );
};
