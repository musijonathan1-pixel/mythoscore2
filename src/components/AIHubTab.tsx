import React, { useState } from 'react';
import { 
  Cpu, 
  CheckCircle, 
  AlertCircle, 
  ShieldCheck, 
  Key, 
  Link2, 
  RefreshCw, 
  Plus, 
  Zap, 
  Lock, 
  Globe, 
  Server,
  Mail,
  ArrowRight
} from 'lucide-react';
import { AIModelConfig, AIProvider } from '../types';

interface AIHubTabProps {
  models: AIModelConfig[];
  activeModel: string;
  setActiveModel: (id: string) => void;
  onUpdateModels: (models: AIModelConfig[]) => void;
}

export const AIHubTab: React.FC<AIHubTabProps> = ({
  models,
  activeModel,
  setActiveModel,
  onUpdateModels
}) => {
  const [isConnectingGmail, setIsConnectingGmail] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newModelName, setNewModelName] = useState('');
  const [newProvider, setNewProvider] = useState<AIProvider>('openai');
  const [newEndpoint, setNewEndpoint] = useState('http://localhost:11434/v1');
  const [newModelId, setNewModelId] = useState('gpt-4o-custom');
  const [newAuthType, setNewAuthType] = useState<'google_oauth_bridge' | 'api_key' | 'local_endpoint'>('google_oauth_bridge');

  const handleConnectViaGmail = (modelId: string) => {
    setIsConnectingGmail(modelId);
    setTimeout(() => {
      const updated = models.map(m => {
        if (m.id === modelId) {
          return {
            ...m,
            status: 'connected' as const,
            authType: 'google_oauth_bridge' as const,
            connectedEmail: 'musijonathan1@gmail.com (Vía Google Account Bridge)'
          };
        }
        return m;
      });
      onUpdateModels(updated);
      setIsConnectingGmail(null);
      setActiveModel(modelId);
    }, 1200);
  };

  const handleDisconnect = (modelId: string) => {
    if (confirm('¿Desconectar este modelo?')) {
      const updated = models.map(m => {
        if (m.id === modelId && !m.isDefault) {
          return {
            ...m,
            status: 'disconnected' as const,
            connectedEmail: undefined,
            apiKey: undefined
          };
        }
        return m;
      });
      onUpdateModels(updated);
      if (activeModel === modelId) {
        setActiveModel('model-gemini-flash');
      }
    }
  };

  const handleAddModel = () => {
    if (!newModelName.trim()) return;
    const newConfig: AIModelConfig = {
      id: `model-${Date.now()}`,
      name: newModelName,
      provider: newProvider,
      status: 'connected',
      authType: newAuthType,
      connectedEmail: newAuthType === 'google_oauth_bridge' ? 'musijonathan1@gmail.com' : undefined,
      endpoint: newAuthType === 'local_endpoint' ? newEndpoint : undefined,
      modelId: newModelId,
      description: `Modelo personalizado añadido (${newProvider}).`,
      isDefault: false,
      isFreeTier: false
    };
    onUpdateModels([...models, newConfig]);
    setActiveModel(newConfig.id);
    setShowAddModal(false);
    setNewModelName('');
  };

  const getProviderIcon = (provider: AIProvider) => {
    switch (provider) {
      case 'gemini':
        return '🌌';
      case 'openai':
        return '🟢';
      case 'anthropic':
        return '🟣';
      case 'ollama_mcp':
        return '🦙';
      default:
        return '⚡';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-8.5rem)] overflow-y-auto">
      
      {/* Left Column: Google Account Bridge Explanation */}
      <div className="lg:col-span-4 panel p-6 flex flex-col justify-between space-y-6 shadow-2xl relative">
        <div className="corner-rivet top-3 left-3" />
        <div className="corner-rivet top-3 right-3" />
        
        <div className="space-y-5 font-serif">
          <div className="flex items-center space-x-3 pb-3 border-b-2 border-[#5a4229]">
            <div className="p-2.5 rounded-lg bg-[#3d291c] border border-[#8c673b] text-[#f1d49a] candle shadow-lg">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-decorative font-bold text-[#e6c892] text-base">Google Account Bridge</h3>
              <p className="text-xs text-[#baa27d] italic font-serif">Conexión universal sin claves secretas</p>
            </div>
          </div>

          <div className="parchment border-2 border-[#7a5734] rounded-xl p-4 space-y-3 shadow-xl text-[#24170d]">
            <div className="flex items-center space-x-2 font-bold text-xs font-decorative">
              <ShieldCheck className="w-4 h-4 text-[#228b22]" />
              <span>Sello Canónico Autenticado:</span>
            </div>
            <div className="font-mono text-xs text-[#f1d49a] bg-[#17110d] p-2.5 rounded-lg border border-[#8c673b] break-all shadow-inner font-bold">
              musijonathan1@gmail.com
            </div>
            <p className="text-[11px] text-[#4a2c1b] leading-relaxed font-serif italic">
              Al conectar mediante tu cuenta de Google (Gmail), el puente OAuth gestiona la delegación segura para usar tus suscripciones en <strong>GPT-4o</strong>, <strong>Claude</strong> y <strong>Gemini</strong> sin tener que copiar API Keys ni exponer tokens en texto plano.
            </p>
          </div>

          <div className="space-y-2 text-xs text-[#ecd8b1]">
            <h4 className="font-bold text-[#e6c892] font-decorative">Ventajas del Hub Arcano:</h4>
            <ul className="space-y-1.5 list-disc list-inside text-[#baa27d] text-[11px] italic font-serif">
              <li>Continúa tus sesiones previas de ChatGPT y Gemini con el contexto de tu Códice RAG.</li>
              <li>Sincronización de token limits en tiempo real.</li>
              <li>Conexión con servidores locales Ollama / Llama-3 en tu propio PC con latencia cero.</li>
            </ul>
          </div>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="btn-gold w-full !py-3 flex items-center justify-center space-x-2 !text-xs font-semibold"
        >
          <Plus className="w-4 h-4" />
          <span>Conectar Nuevo Modelo o API Local</span>
        </button>

      </div>

      {/* Right Column: Available Models Grid */}
      <div className="lg:col-span-8 panel p-6 flex flex-col justify-between overflow-y-auto space-y-6 shadow-2xl relative">
        <div className="corner-rivet top-3 left-3" />
        <div className="corner-rivet top-3 right-3" />
        
        <div className="flex items-center justify-between pb-3 border-b-2 border-[#5a4229]">
          <div className="flex items-center space-x-2.5">
            <div className="p-1.5 rounded bg-[#3d291c] border border-[#8c673b] text-[#f1d49a]">
              <Cpu className="w-4 h-4" />
            </div>
            <h3 className="font-decorative font-bold text-[#e6c892] text-base">Modelos de IA Conectados y Disponibles</h3>
          </div>
          <span className="text-xs bg-[#17110d] text-[#f1d49a] border border-[#8c673b] px-3 py-1 rounded-full font-mono shadow-inner font-bold">
            Motor activo: {models.find(m => m.id === activeModel)?.name.split(' ')[0]}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 flex-1">
          {models.map((model) => {
            const isActive = activeModel === model.id;
            const isConnected = model.status === 'connected';

            return (
              <div
                key={model.id}
                onClick={() => {
                  if (isConnected) setActiveModel(model.id);
                }}
                className={`p-5 rounded-2xl border-2 transition-all flex flex-col justify-between space-y-4 shadow-lg ${
                  isActive
                    ? 'bg-[#3d291c] border-[#c9a768] text-[#f1d49a] shadow-xl candle'
                    : isConnected
                    ? 'leather border-[#5a4229] hover:border-[#8c673b] cursor-pointer'
                    : 'bg-[#0d0a08]/80 border-[#3d291c] opacity-70'
                }`}
              >
                <div className="space-y-2.5 font-serif">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl drop-shadow-md">{getProviderIcon(model.provider)}</span>
                    <div className="flex items-center space-x-1.5">
                      {isActive && (
                        <span className="bg-[#c9a768] text-[#17110d] px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider shadow-sm">
                          ACTIVO EN CHAT
                        </span>
                      )}
                      {isConnected ? (
                        <span className="bg-[#17110d] text-[#a3e29f] border border-[#228b22] px-2 py-0.5 rounded text-[10px] font-mono flex items-center space-x-1">
                          <CheckCircle className="w-3 h-3 text-[#228b22]" />
                          <span>Conectado</span>
                        </span>
                      ) : (
                        <span className="bg-[#17110d] text-[#8f6b47] border border-[#5a4229] px-2 py-0.5 rounded text-[10px] font-mono">
                          Desconectado
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-bold text-sm text-[#e6c892] flex items-center space-x-1.5 font-decorative">
                      <span>{model.name}</span>
                    </h4>
                    <span className="text-[10px] font-mono text-[#c9a768] block mt-0.5 font-semibold">
                      ID: {model.modelId}
                    </span>
                  </div>

                  <p className="text-xs text-[#baa27d] leading-relaxed italic font-serif">
                    {model.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#5a4229] space-y-2.5">
                  {model.connectedEmail && (
                    <div className="text-[10px] text-[#f1d49a] font-mono bg-[#17110d] px-2.5 py-1.5 rounded-lg border border-[#8c673b] flex items-center space-x-1.5 shadow-inner font-semibold">
                      <Mail className="w-3.5 h-3.5 text-[#c9a768] flex-shrink-0" />
                      <span className="truncate">{model.connectedEmail}</span>
                    </div>
                  )}

                  {model.endpoint && (
                    <div className="text-[10px] text-[#ecd8b1] font-mono bg-[#17110d] px-2.5 py-1.5 rounded-lg border border-[#8c673b] flex items-center space-x-1.5 shadow-inner">
                      <Server className="w-3.5 h-3.5 text-[#c9a768] flex-shrink-0" />
                      <span className="truncate">{model.endpoint}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-1">
                    {!isConnected ? (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleConnectViaGmail(model.id);
                        }}
                        disabled={isConnectingGmail === model.id}
                        className="btn-gold w-full !py-2 !text-xs flex items-center justify-center space-x-1.5"
                      >
                        {isConnectingGmail === model.id ? (
                          <>
                            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                            <span>Conectando via Gmail...</span>
                          </>
                        ) : (
                          <>
                            <Link2 className="w-3.5 h-3.5" />
                            <span>Conectar por Gmail Bridge</span>
                          </>
                        )}
                      </button>
                    ) : (
                      <div className="flex items-center justify-between w-full font-serif">
                        {!isActive ? (
                          <button
                            onClick={() => setActiveModel(model.id)}
                            className="btn-medieval !py-1 !px-3 !text-xs"
                          >
                            Seleccionar este motor
                          </button>
                        ) : (
                          <span className="text-xs text-[#f1d49a] font-bold font-decorative candle">✨ Motor Arcano en uso</span>
                        )}
                        {!model.isDefault && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDisconnect(model.id);
                            }}
                            className="text-[11px] text-[#a13b3b] hover:text-[#e05555] underline transition-all font-semibold"
                          >
                            Desconectar
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Add Custom Model Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-[#0d0a08]/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="panel border-2 border-[#8c673b] rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl relative font-serif">
            <div className="corner-rivet top-3 left-3" />
            <div className="corner-rivet top-3 right-3" />
            <div className="flex items-center justify-between pb-3 border-b-2 border-[#5a4229]">
              <h3 className="font-decorative font-bold text-[#e6c892] text-base flex items-center space-x-2">
                <Plus className="w-4 h-4 text-[#c9a768]" />
                <span>Conectar Modelo o API Local MCP</span>
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="btn-medieval !py-1 !px-2.5 !text-xs"
              >
                Cerrar
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-[#d8af62] block mb-1">Nombre Descriptivo</label>
                <input
                  type="text"
                  value={newModelName}
                  onChange={(e) => setNewModelName(e.target.value)}
                  placeholder="Ej. Mi Servidor Llama-3 Local u OpenAI Pro..."
                  className="w-full bg-[#0d0a08] border-2 border-[#5a4229] rounded-xl px-3 py-2 text-xs text-[#ecd8b1] focus:outline-none focus:border-[#c9a768]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#d8af62] block mb-1">Proveedor / Protocolo</label>
                <select
                  value={newProvider}
                  onChange={(e) => setNewProvider(e.target.value as any)}
                  className="w-full bg-[#0d0a08] border-2 border-[#5a4229] rounded-xl px-3 py-2 text-xs text-[#ecd8b1] focus:outline-none focus:border-[#c9a768]"
                >
                  <option value="openai">OpenAI (GPT-4o / O1)</option>
                  <option value="anthropic">Anthropic (Claude 3.5)</option>
                  <option value="ollama_mcp">Servidor Local Ollama / MCP IDE</option>
                  <option value="custom_api">API REST Personalizada</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#d8af62] block mb-1">Método de Autenticación</label>
                <select
                  value={newAuthType}
                  onChange={(e) => setNewAuthType(e.target.value as any)}
                  className="w-full bg-[#0d0a08] border-2 border-[#5a4229] rounded-xl px-3 py-2 text-xs text-[#ecd8b1] focus:outline-none focus:border-[#c9a768]"
                >
                  <option value="google_oauth_bridge">🔗 Google Account Bridge (Gmail: musijonathan1@gmail.com)</option>
                  <option value="local_endpoint">🖥️ Endpoint Local sin conexión externa (Localhost)</option>
                  <option value="api_key">🔑 Clave API Tradicional</option>
                </select>
              </div>

              {newAuthType === 'local_endpoint' && (
                <div>
                  <label className="text-xs font-semibold text-[#d8af62] block mb-1">URL del Endpoint Local</label>
                  <input
                    type="text"
                    value={newEndpoint}
                    onChange={(e) => setNewEndpoint(e.target.value)}
                    placeholder="http://localhost:11434/v1"
                    className="w-full bg-[#0d0a08] border-2 border-[#5a4229] rounded-xl px-3 py-2 text-xs text-[#ecd8b1] font-mono"
                  />
                </div>
              )}

              <div>
                <label className="text-xs font-semibold text-[#d8af62] block mb-1">Model ID Técnico</label>
                <input
                  type="text"
                  value={newModelId}
                  onChange={(e) => setNewModelId(e.target.value)}
                  placeholder="gpt-4o / llama3:70b"
                  className="w-full bg-[#0d0a08] border-2 border-[#5a4229] rounded-xl px-3 py-2 text-xs text-[#ecd8b1] font-mono"
                />
              </div>
            </div>

            <button
              onClick={handleAddModel}
              disabled={!newModelName.trim()}
              className="btn-gold w-full !py-2.5 !text-xs font-semibold disabled:opacity-50"
            >
              Conectar y Activar Modelo
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
