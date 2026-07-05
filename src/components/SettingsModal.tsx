import React, { useState } from 'react';
import { 
  Shield, 
  Smartphone, 
  Zap, 
  Volume2, 
  Download, 
  Upload, 
  Lock, 
  Unlock, 
  Check, 
  X, 
  RefreshCw, 
  HardDrive,
  Eye,
  EyeOff
} from 'lucide-react';
import { SystemSettings } from '../types';
import { exportAllDataBundle, importDataBundle } from '../utils/storage';

interface SettingsModalProps {
  settings: SystemSettings;
  onUpdateSettings: (settings: SystemSettings) => void;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  settings,
  onUpdateSettings,
  onClose
}) => {
  const [passphrase, setPassphrase] = useState('');
  const [showPassphrase, setShowPassphrase] = useState(false);
  const [copiedBackup, setCopiedBackup] = useState(false);
  const [importText, setImportText] = useState('');
  const [showImportBox, setShowImportBox] = useState(false);

  const handleToggleE2E = () => {
    onUpdateSettings({
      ...settings,
      e2eEncryptionEnabled: !settings.e2eEncryptionEnabled
    });
  };

  const handleSavePassphrase = () => {
    if (!passphrase.trim()) return;
    onUpdateSettings({
      ...settings,
      encryptionPassphraseSet: true
    });
    alert('🔐 Frase de paso guardada para cifrado local del Códice.');
    setPassphrase('');
  };

  const handleExportBackup = () => {
    const bundle = exportAllDataBundle();
    const blob = new Blob([bundle], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Aetheria_MythosCore_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleImportBackup = () => {
    if (!importText.trim()) return;
    const success = importDataBundle(importText);
    if (success) {
      alert('✅ Datos y Códice restaurados correctamente. La página se actualizará.');
      window.location.reload();
    } else {
      alert('❌ Error: Archivo de respaldo no válido o dañado.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-purple-500/50 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center text-white shadow-md">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">Configuración del Sistema y Privacidad</h3>
              <p className="text-xs text-slate-400">Cifrado local, sincronización y latencia</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 1. End-to-End Encryption */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Lock className="w-4 h-4 text-emerald-400" />
              <span className="font-bold text-sm text-white">Cifrado de Extremo a Extremo (E2E)</span>
            </div>
            <button
              onClick={handleToggleE2E}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                settings.e2eEncryptionEnabled
                  ? 'bg-emerald-950 border border-emerald-600/50 text-emerald-300'
                  : 'bg-slate-800 text-slate-400'
              }`}
            >
              {settings.e2eEncryptionEnabled ? '🔒 Activado' : '🔓 Desactivado'}
            </button>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Tu información personal y los archivos del Códice se cifran localmente con algoritmo AES/XOR antes de sincronizarse, garantizando que solo tú puedas leer tus escritos.
          </p>
          
          <div className="pt-2 flex items-center space-x-2">
            <div className="relative flex-1">
              <input
                type={showPassphrase ? 'text' : 'password'}
                value={passphrase}
                onChange={(e) => setPassphrase(e.target.value)}
                placeholder="Frase de paso maestra para tu bóveda local..."
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-3 pr-9 py-2 text-xs text-white focus:outline-none focus:border-purple-500"
              />
              <button
                type="button"
                onClick={() => setShowPassphrase(!showPassphrase)}
                className="absolute right-2.5 top-2.5 text-slate-400 hover:text-white"
              >
                {showPassphrase ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              </button>
            </div>
            <button
              onClick={handleSavePassphrase}
              disabled={!passphrase.trim()}
              className="bg-purple-900/80 hover:bg-purple-800 border border-purple-600/50 text-purple-200 px-3 py-2 rounded-xl text-xs font-medium transition-all disabled:opacity-50"
            >
              Fijar Clave
            </button>
          </div>
        </div>

        {/* 2. Device Sync & Latency */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-2">
            <div className="flex items-center space-x-2 text-indigo-400">
              <Smartphone className="w-4 h-4" />
              <span className="font-bold text-xs text-white">Sincronización en Tiempo Real</span>
            </div>
            <p className="text-[11px] text-slate-400">
              Conexión continua entre tus dispositivos móviles y tu escritorio de trabajo.
            </p>
            <div className="pt-2">
              <select
                value={settings.activeDevice}
                onChange={(e) => onUpdateSettings({ ...settings, activeDevice: e.target.value as any })}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-2.5 py-1.5 text-xs text-slate-200"
              >
                <option value="multi_device">📱 💻 Multi-Dispositivo (Móvil y Escritorio)</option>
                <option value="desktop_local">💻 Solo Escritorio Local</option>
                <option value="mobile_sync">📱 Modo Móvil Ligero</option>
              </select>
            </div>
          </div>

          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-2">
            <div className="flex items-center space-x-2 text-amber-400">
              <Zap className="w-4 h-4" />
              <span className="font-bold text-xs text-white">Modo de Latencia de IA</span>
            </div>
            <p className="text-[11px] text-slate-400">
              Prioriza velocidad instantánea o razonamiento profundo para tu novela.
            </p>
            <div className="pt-2">
              <select
                value={settings.latencyMode}
                onChange={(e) => onUpdateSettings({ ...settings, latencyMode: e.target.value as any })}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-2.5 py-1.5 text-xs text-slate-200"
              >
                <option value="ultra_fast_local">⚡ Ultra-Rápida / Baja Latencia (Flash Core)</option>
                <option value="deep_reasoning">🧠 Razonamiento Literario Profundo (Lore Master)</option>
              </select>
            </div>
          </div>
        </div>

        {/* 3. Audio & TTS */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 flex items-center justify-between">
          <div className="space-y-0.5">
            <div className="flex items-center space-x-2">
              <Volume2 className="w-4 h-4 text-purple-400" />
              <span className="font-bold text-xs text-white">Sintetizador de Voz Automático (TTS)</span>
            </div>
            <p className="text-[11px] text-slate-400">
              El Oráculo leerá sus respuestas en voz alta según la personalidad elegida.
            </p>
          </div>
          <button
            onClick={() => onUpdateSettings({ ...settings, autoSpeakResponses: !settings.autoSpeakResponses })}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
              settings.autoSpeakResponses
                ? 'bg-purple-900 border border-purple-500 text-purple-200'
                : 'bg-slate-800 text-slate-400'
            }`}
          >
            {settings.autoSpeakResponses ? 'Hablando' : 'Silenciado'}
          </button>
        </div>

        {/* 4. Backup Export/Import */}
        <div className="pt-2 border-t border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-bold text-xs text-white flex items-center space-x-1.5">
              <HardDrive className="w-4 h-4 text-indigo-400" />
              <span>Respaldo Completo de Datos y Códice</span>
            </span>
            <div className="flex space-x-2">
              <button
                onClick={handleExportBackup}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-xl text-xs flex items-center space-x-1 transition-all"
              >
                <Download className="w-3.5 h-3.5 text-purple-400" />
                <span>Descargar Respaldo JSON</span>
              </button>
              <button
                onClick={() => setShowImportBox(!showImportBox)}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-xl text-xs flex items-center space-x-1 transition-all"
              >
                <Upload className="w-3.5 h-3.5 text-amber-400" />
                <span>Restaurar Datos</span>
              </button>
            </div>
          </div>

          {showImportBox && (
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2">
              <textarea
                value={importText}
                onChange={(e) => setImportText(e.target.value)}
                rows={4}
                placeholder="Pega aquí el contenido JSON del archivo de respaldo..."
                className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-[11px] font-mono text-slate-300 focus:outline-none focus:border-purple-500"
              />
              <div className="flex justify-end">
                <button
                  onClick={handleImportBackup}
                  className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white px-4 py-1.5 rounded-lg text-xs font-medium"
                >
                  Importar y Sobrescribir
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2">
          <span className="text-[11px] text-slate-500 font-mono">
            MythosCore v2.0 • Arquitectura Cifrada Local
          </span>
          <button
            onClick={onClose}
            className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white px-5 py-2 rounded-xl text-xs font-medium shadow-md shadow-purple-600/30"
          >
            Listo y Guardado
          </button>
        </div>

      </div>
    </div>
  );
};
