import React, { useState } from 'react';
import { 
  Image as ImageIcon, 
  Sparkles, 
  BookOpen, 
  Plus, 
  Download, 
  Maximize2, 
  RefreshCw, 
  Check, 
  Layers, 
  Palette, 
  Eye, 
  Share2
} from 'lucide-react';
import { GeneratedImage, LoreEntry, ImageStyle, CharacterProfile } from '../types';
import { generateLoreImage } from '../services/api';

interface ImageStudioTabProps {
  images: GeneratedImage[];
  onAddImage: (img: GeneratedImage) => void;
  loreEntries: LoreEntry[];
  activeModel: string;
  characterProfiles?: CharacterProfile[];
}

export const ImageStudioTab: React.FC<ImageStudioTabProps> = ({
  images,
  onAddImage,
  loreEntries,
  activeModel,
  characterProfiles = []
}) => {
  const [prompt, setPrompt] = useState('');
  const [selectedStyle, setSelectedStyle] = useState<ImageStyle>('concept_art');
  const [selectedLoreIds, setSelectedLoreIds] = useState<string[]>(['lore-2']);
  const [isGenerating, setIsGenerating] = useState(false);
  const [previewModalImage, setPreviewModalImage] = useState<GeneratedImage | null>(null);

  const styles: { id: ImageStyle; label: string; desc: string }[] = [
    { id: 'concept_art', label: 'Arte Conceptual MMORPG', desc: 'Ilustración panorámica de mundos y fortalezas flotantes con iluminación 8k.' },
    { id: 'character_portrait', label: 'Retrato de Personaje', desc: 'Enfoque detallado de NPCs, razas cristalinas y armaduras feudales.' },
    { id: 'map_cartography', label: 'Cartografía & Mapas', desc: 'Mapas antiguos sobre pergamino de continentes, grietas y abismos.' },
    { id: 'artifact_render', label: 'Render de Artefacto', desc: 'Diseño en primer plano de armas míticas, esquirlas y reliquias.' },
    { id: 'dark_oil_painting', label: 'Óleo Medieval Oscuro', desc: 'Pintura al óleo realista con tono sombrío e histórico de batallas.' },
    { id: 'cinematic_rpg', label: 'Cinemática de Videojuego', desc: 'Escena épica con iluminación de motor gráfico moderno y reflejos.' }
  ];

  const toggleLoreSelection = (id: string) => {
    if (selectedLoreIds.includes(id)) {
      setSelectedLoreIds(selectedLoreIds.filter(item => item !== id));
    } else {
      setSelectedLoreIds([...selectedLoreIds, id]);
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);

    try {
      const result = await generateLoreImage(
        prompt,
        selectedStyle,
        selectedLoreIds,
        loreEntries,
        activeModel,
        characterProfiles
      );

      const newImg: GeneratedImage = {
        id: `img-${Date.now()}`,
        title: prompt.slice(0, 45) + '...',
        prompt: prompt,
        enhancedPrompt: result.enhancedPrompt || prompt,
        imageUrl: result.imageUrl,
        relatedLoreIds: selectedLoreIds,
        createdAt: new Date().toISOString(),
        style: selectedStyle,
        modelUsed: result.modelUsed || 'Gemini 3.1 Flash Image Studio',
        aspectRatio: '16:9'
      };

      onAddImage(newImg);
      setPrompt('');
    } catch (err: any) {
      alert(`Error al generar imagen: ${err.message || 'Intenta nuevamente.'}`);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-8.5rem)] overflow-y-auto">
      
      {/* Left Column: Prompt Studio & Lore Linking */}
      <div className="lg:col-span-5 panel p-6 flex flex-col justify-between space-y-6 shadow-2xl relative">
        <div className="corner-rivet top-3 left-3" />
        <div className="corner-rivet top-3 right-3" />
        
        <div className="space-y-5">
          <div className="flex items-center space-x-3 pb-3 border-b-2 border-[#5a4229]">
            <div className="p-2.5 rounded-lg bg-[#3d291c] border border-[#8c673b] text-[#f1d49a] candle shadow-lg">
              <Palette className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-decorative font-bold text-[#e6c892] text-lg">Estudio Visual de Lore</h3>
              <p className="text-xs text-[#baa27d] font-serif italic">Genera arte coherente con tus códices canónicos</p>
            </div>
          </div>

          {/* Prompt input */}
          <div className="space-y-1.5 font-serif">
            <label className="text-xs font-semibold text-[#d8af62] flex items-center justify-between">
              <span>Descripción de la escena / concepto:</span>
              <span className="text-[10px] text-[#a3e29f] font-mono font-bold">Motor Canónico RAG</span>
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={4}
              placeholder="Ej. La Alta Matriarca Seraphina observando el atardecer desde su torre de obsidiana en Val-Vaelor, con el Éter Desgarrado en el cielo..."
              className="w-full bg-[#0d0a08] border-2 border-[#5a4229] rounded-xl p-3 text-sm text-[#ecd8b1] placeholder-[#7a6248] focus:outline-none focus:border-[#c9a768] leading-relaxed shadow-inner"
            />
          </div>

          {/* Style Selector */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#d8af62] block font-serif">Estilo Visual</label>
            <div className="grid grid-cols-2 gap-2">
              {styles.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setSelectedStyle(st.id)}
                  className={`text-left p-2.5 rounded-xl border-2 transition-all ${
                    selectedStyle === st.id
                      ? 'bg-[#3d291c] border-[#c9a768] text-[#f1d49a] shadow-md candle'
                      : 'leather border-[#5a4229] text-[#baa27d] hover:border-[#8c673b] hover:text-[#e6c892]'
                  }`}
                >
                  <div className="font-semibold text-xs font-serif text-[#e6c892]">{st.label}</div>
                  <div className="text-[10px] text-[#9c8263] line-clamp-1 mt-0.5 font-serif italic">{st.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Link Lore Entries for Coherence */}
          <div className="space-y-2 font-serif">
            <label className="text-xs font-semibold text-[#d8af62] flex items-center justify-between">
              <span className="flex items-center space-x-1">
                <BookOpen className="w-3.5 h-3.5 text-[#c9a768]" />
                <span>Vincular Códices para Coherencia:</span>
              </span>
              <span className="text-[11px] text-[#baa27d] font-mono">{selectedLoreIds.length} seleccionados</span>
            </label>
            <div className="max-h-40 overflow-y-auto space-y-1.5 bg-[#17110d] p-2 rounded-xl border-2 border-[#5a4229] pr-1 shadow-inner">
              {loreEntries.map((l) => {
                const isSelected = selectedLoreIds.includes(l.id);
                return (
                  <div
                    key={l.id}
                    onClick={() => toggleLoreSelection(l.id)}
                    className={`p-2 rounded-lg text-xs cursor-pointer flex items-center justify-between transition-all ${
                      isSelected
                        ? 'bg-[#3d291c] border border-[#c9a768] text-[#f1d49a] candle'
                        : 'leather border border-[#5a4229] text-[#baa27d] hover:border-[#8c673b]'
                    }`}
                  >
                    <div className="truncate pr-2">
                      <span className="font-semibold text-[#e6c892]">{l.title}</span>
                      <span className="text-[10px] text-[#9c8263] block truncate italic">{l.summary}</span>
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-[#228b22] flex-shrink-0" />}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Generate Button */}
        <div className="pt-4 border-t-2 border-[#5a4229]">
          <button
            onClick={handleGenerate}
            disabled={isGenerating || !prompt.trim()}
            className="btn-gold w-full !py-3.5 !text-sm flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                <span>Sintetizando ilustración en el Grimorio...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Generar Ilustración Canónica</span>
              </>
            )}
          </button>
        </div>

      </div>

      {/* Right Column: Gallery & Preview */}
      <div className="lg:col-span-7 panel p-6 flex flex-col justify-between overflow-y-auto space-y-6 shadow-2xl relative">
        <div className="corner-rivet top-3 left-3" />
        <div className="corner-rivet top-3 right-3" />
        
        <div className="flex items-center justify-between pb-3 border-b-2 border-[#5a4229]">
          <div className="flex items-center space-x-2.5">
            <div className="p-1.5 rounded bg-[#3d291c] border border-[#8c673b] text-[#f1d49a]">
              <ImageIcon className="w-4 h-4" />
            </div>
            <h3 className="font-decorative font-bold text-[#e6c892] text-base">Galería de Concept Art y Lore</h3>
          </div>
          <span className="text-xs bg-[#17110d] text-[#f1d49a] border border-[#8c673b] px-3 py-1 rounded-full font-mono shadow-inner font-bold">
            {images.length} piezas guardadas
          </span>
        </div>

        {/* Grid of Generated Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 flex-1">
          {images.map((img) => (
            <div
              key={img.id}
              className="parchment rounded-2xl overflow-hidden flex flex-col justify-between group hover:border-[#c9a768] transition-all shadow-xl border-2 border-[#7a5734]"
            >
              <div className="relative aspect-video overflow-hidden bg-[#17110d] border-b-2 border-[#7a5734]">
                <img
                  src={img.imageUrl}
                  alt={img.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2 right-2 flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => setPreviewModalImage(img)}
                    className="p-1.5 bg-[#17110d]/90 hover:bg-[#2b1d13] text-[#f1d49a] border border-[#8c673b] rounded-lg backdrop-blur-sm shadow-md"
                    title="Ampliar imagen"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="absolute bottom-2 left-2 bg-[#17110d]/90 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-mono font-bold text-[#f1d49a] border border-[#8c673b] shadow-sm">
                  {img.style.replace('_', ' ')}
                </div>
              </div>

              <div className="p-4 space-y-2 flex-1 flex flex-col justify-between font-serif">
                <div>
                  <h4 className="font-bold text-xs sm:text-sm text-[#24170d] truncate font-decorative" title={img.prompt}>
                    {img.title}
                  </h4>
                  <p className="text-[11px] text-[#4a2c1b] line-clamp-2 mt-1 italic">
                    {img.enhancedPrompt || img.prompt}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#8f6b47] flex items-center justify-between text-[10px] text-[#59381f] font-mono font-semibold">
                  <span>🤖 {img.modelUsed.split(' ')[0]}</span>
                  <span>{new Date(img.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Fullscreen Preview Modal (Ancient Frame) */}
      {previewModalImage && (
        <div className="fixed inset-0 z-50 bg-[#0d0a08]/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="panel border-2 border-[#8c673b] rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl flex flex-col max-h-[90vh] relative">
            <div className="corner-rivet top-3 left-3" />
            <div className="corner-rivet top-3 right-3" />
            <div className="p-4 border-b-2 border-[#5a4229] flex items-center justify-between bg-[#17110d]">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-[#c9a768] candle" />
                <h3 className="font-decorative font-bold text-[#e6c892] text-base">{previewModalImage.title}</h3>
              </div>
              <button
                onClick={() => setPreviewModalImage(null)}
                className="btn-medieval !py-1 !px-3 !text-xs"
              >
                Cerrar Códice
              </button>
            </div>

            <div className="flex-1 overflow-auto bg-[#0d0a08] flex items-center justify-center p-4 border-b-2 border-[#5a4229]">
              <img
                src={previewModalImage.imageUrl}
                alt={previewModalImage.title}
                className="max-w-full max-h-[65vh] object-contain rounded-lg border-2 border-[#5a4229] shadow-2xl"
              />
            </div>

            <div className="p-4 bg-[#17110d] space-y-2 text-xs font-serif">
              <div>
                <span className="font-bold text-[#d8af62] font-decorative">Prompt Enriquecido por el Grimorio:</span>
                <p className="text-[#ecd8b1] font-serif italic mt-1 text-[11px] leather p-3 rounded-lg border border-[#5a4229] shadow-inner leading-relaxed">
                  {previewModalImage.enhancedPrompt || previewModalImage.prompt}
                </p>
              </div>
              <div className="flex items-center justify-between text-[#9c8263] text-[11px] font-mono pt-1">
                <span>Motor Canónico: {previewModalImage.modelUsed}</span>
                <span>Estilo Arcano: {previewModalImage.style}</span>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
