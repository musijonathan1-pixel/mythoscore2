import { LoreEntry, AIModelConfig, AssistantPersonality, MemoryLog, GeneratedImage, SystemSettings, Project } from '../types';

export const initialLoreEntries: LoreEntry[] = [
  {
    id: 'lore-1',
    title: 'El Éter Desgarrado (Cosmología de Aetheria)',
    category: 'magic_cosmology',
    summary: 'El origen de la magia y la fractura cuántica que creó los reinos del MMORPG.',
    content: `# El Éter Desgarrado

Hace dos milenios, durante la **Gran Conjunción Solar**, los Siete Archimagos de Val-Vaelor intentaron anclar el tejido astral al plano material. En lugar de ello, la matriz etérea se fracturó, provocando *El Gran Desgarro*.

## Leyes de la Magia
1. **Fatiga Somática (Canon):** Todo hechizo consume directamente la energía física y glucosa del invocador. No existe "maná infinito"; un mago que exceda su límite sufre *cristalización celular*.
2. **Resonancia de Fragmentos:** Los jugadores del MMORPG obtienen sus clases al entrar en contacto con Esquirlas del Éter dispersas por el continente de Oakhaven.
3. **Las Tres Lunas:** Solamente cuando la Luna de Ónice está en el cénit se pueden forjar armas de rareza Mítica.`,
    tags: ['Cosmología', 'Magia', 'Canon', 'MMORPG Clases', 'Éter'],
    updatedAt: '2026-07-04T18:30:00Z',
    isSecret: false,
    linkedIds: ['lore-2', 'lore-3']
  },
  {
    id: 'lore-2',
    title: 'Los Elfos Cristalinos de Val-Vaelor',
    category: 'factions',
    summary: 'Una raza antigua cuyos cuerpos están fusionados con cuarzo etéreo tras la catástrofe.',
    content: `# Elfos Cristalinos de Val-Vaelor

A diferencia de los elfos tradicionales de los bosques, los habitantes de **Val-Vaelor** sufrieron una mutación física permanente cuando el Éter se fracturó. Sus huesos y parte de su epidermis están hechos de *Cuarzo Luminiscente*.

## Características Raciales (MMORPG Stats)
- **Resistencia Arcana:** +25% contra daño mágico de fuego y electricidad.
- **Debilidad Física:** Sus articulaciones de cristal resonante pueden quebrarse ante impactos de martillos contundentes (+15% daño contundente recibido).
- **Cultura:** Viven en torres de obsidiana flotante. Valoran el conocimiento científico por encima de todo y desprecian a las facciones feudales del sur.
- **Líder Actual:** *Alta Matriarca Seraphina Luz-de-Hielo*.`,
    tags: ['Facciones', 'Elfos Cristalinos', 'Razas MMORPG', 'Val-Vaelor'],
    updatedAt: '2026-07-04T20:15:00Z',
    isSecret: false,
    linkedIds: ['lore-1', 'lore-4']
  },
  {
    id: 'lore-3',
    title: 'La Orden de Hierro y Obsidiana',
    category: 'factions',
    summary: 'Caballeros inquisidores dedicados a purgar la magia y cazar monstruos del desgarro.',
    content: `# La Orden de Hierro y Obsidiana

Fundada por el **Rey Guerrero Kaelen el Invicto**, esta facción militar es la principal potencia en el continente sur de *Drak-Kalon*.

## Filosofía y Arsenal
- **Lema:** *"El hierro no miente, la magia corrompe."*
- **Tecnología:** Utilizan pólvora negra refinada y armaduras pesadas recubiertas con polvo de antimagia (Plomo Astral).
- **Rol en el MMORPG:** Sirven como facción de inicio para las clases Paladín Inquisidor, Ingeniero de Asedio y Guerrero Bastión.
- **Relación con Jugadores:** Neutral-Hostil hacia usuarios de magia pura (Hechiceros/Brujos) hasta que ganen reputación de rango *Vanguardia*.`,
    tags: ['Facciones', 'Orden de Hierro', 'Drak-Kalon', 'Inquisidores', 'Pólvora'],
    updatedAt: '2026-07-05T01:10:00Z',
    isSecret: false,
    linkedIds: ['lore-1', 'lore-5']
  },
  {
    id: 'lore-4',
    title: 'Seraphina Luz-de-Hielo (NPC Principal)',
    category: 'characters',
    summary: 'La Alta Matriarca de los Elfos Cristalinos. Mentora de la campaña principal.',
    content: `# Alta Matriarca Seraphina Luz-de-Hielo

Seraphina tiene más de 1,400 años. El lado izquierdo de su rostro es enteramente de cristal amatista parpadeante que reacciona a las emociones de sus interlocutores.

## Diálogos y Personalidad
- **Tono de voz:** Frío, melódico, pausado y con eco cristalino.
- **Motivación en el Libro:** Intenta evitar una guerra total entre Val-Vaelor y la Orden de Hierro mientras investiga una nueva grieta en el Abismo de Sombras.
- **Misión de Bienvenida (MMORPG):** *"El Despertar del Éter"*. Ella entrega el primer artefacto de vinculación al jugador.`,
    tags: ['Personaje Principal', 'NPC', 'Mentora', 'Seraphina', 'Elfos Cristalinos'],
    updatedAt: '2026-07-05T03:45:00Z',
    isSecret: false,
    linkedIds: ['lore-2']
  },
  {
    id: 'lore-5',
    title: 'Cronología de los Tres Eclipses (Línea de Tiempo)',
    category: 'timeline',
    summary: 'Historia cronológica del mundo desde la Edad de Oro hasta la Era de Caos actual.',
    content: `# Cronología de los Tres Eclipses

- **Año 0 - Era del Sol Unificado:** Fundación del Imperio Astral de Oakhaven. Paz global y comercio entre humanos y elfos.
- **Año 540 - Primer Eclipse (El Desgarro):** Fallo del ritual de los Siete Archimagos. Caída de Val-Vaelor. Mutación cristalina.
- **Año 890 - Segundo Eclipse (Las Guerras de Pólvora):** Formación de la Orden de Hierro. Batalla del Río de Sangre.
- **Año 1200 (Presente del Libro y MMORPG) - Tercer Eclipse Inminente:** Apertura del Portal del Abismo en la Cordillera Escarlata. Inicio del llamado a los *Aventureros Despertados* (los jugadores).`,
    tags: ['Línea de Tiempo', 'Historia', 'Eclipses', 'Era del Caos'],
    updatedAt: '2026-07-04T12:00:00Z',
    isSecret: false,
    linkedIds: ['lore-1', 'lore-3']
  },
  {
    id: 'lore-6',
    title: 'La Filo-de-Eclipse (Artefacto Legendario)',
    category: 'items_artifacts',
    summary: 'Espada de materia oscura forjada en el Segundo Eclipse. Objeto del deseo del antagonista.',
    content: `# La Filo-de-Eclipse (Espada Legendaria)

Forjada con el corazón de un meteorito caído durante el Segundo Eclipse y templada en sangre de dragón astral.

## Atributos de Juego (Item Tier: Mítico / Reliquia)
- **Daño:** 450 - 620 Daño de Vacío.
- **Habilidad Pasiva (Devorar Luz):** Cada golpe exitoso roba un 5% del maná o vigor del objetivo para regenerar al portador.
- **Lore Secret:** Solo quien posea el linaje antiguo o una esquirla de alma pura puede empuñarla sin que la hoja consuma su cordura. En el libro, se encuentra sellada en la Cripta de los Olvidados.`,
    tags: ['Artefactos', 'Armas Míticas', 'Espada Legendaria', 'Lore Secreto'],
    updatedAt: '2026-07-05T05:20:00Z',
    isSecret: true,
    linkedIds: ['lore-5']
  },
  {
    id: 'lore-7',
    title: 'Glosario Canónico: Términos y Conceptos Clave',
    category: 'glossary',
    summary: 'Definiciones rápidas de términos de worldbuilding, magia, tecnología y minerales de Aetheria.',
    content: `# Glosario de Términos del Códice

- **Fatiga Somática:** Límite fisiológico del uso mágico en Aetheria. Exceder el gasto energético causa cristalización celular irrevocable.
- **Plomo Astral:** Aleación pesada utilizada por la Orden de Hierro capaz de anular o disipar ondas de éter mágico en un radio de 5 metros.
- **Esquirlas del Éter:** Fragmentos cuánticos de la Gran Conjunción que otorgan clases, habilidades y pasivas a los Aventureros Despertados en el MMORPG.
- **Val-Vaelor:** Bastión flotante de obsidiana y cuarzo habitado por los Elfos Cristalinos.
- **Drak-Kalon:** Continente sur y sede central del imperio militar de la Orden de Hierro.`,
    tags: ['Glosario', 'Términos', 'Definiciones', 'Canon', 'MMORPG'],
    updatedAt: '2026-07-05T06:00:00Z',
    isSecret: false,
    linkedIds: ['lore-1', 'lore-3']
  },
  {
    id: 'lore-8',
    title: 'Temario y Módulos de la Novela & MMORPG',
    category: 'thematic_modules',
    summary: 'Estructura por módulos desglosada del libro y su conversión futura a expansiones del videojuego.',
    content: `# Temario y Módulos de Desarrollo (Libro -> MMORPG)

## Módulo 1: La Fractura de las Tres Lunas (Libro: Capítulos 1 al 8)
- **Enfoque Literario:** Introducción al protagonista en las fronteras de Oakhaven y el primer contacto con el Desgarro.
- **Traducción a MMORPG (Fase de Inicio - Lvl 1 a 15):** Tutorial de despertar de clases, mecánicas de fatiga somática y misiones de facción iniciales.

## Módulo 2: Diplomacia de Obsidiana (Libro: Capítulos 9 al 16)
- **Enfoque Literario:** El conflicto político entre Seraphina Luz-de-Hielo y el Rey Kaelen el Invicto en la Cordillera Escarlata.
- **Traducción a MMORPG (Fase Media - Lvl 16 a 40):** Sistema de reputación PvPvE, mazmorras de las Torres Flotantes y asedios con cañones de pólvora.

## Módulo 3: El Abismo Despertado (Libro: Capítulos 17 al 24)
- **Enfoque Literario:** La verdadera amenaza detrás del Tercer Eclipse y la búsqueda de la Filo-de-Eclipse.
- **Traducción a MMORPG (Endgame - Lvl 45+ & Raids):** Incursiones contra los Estatuarios Caídos y jefes mundiales del Abismo.`,
    tags: ['Temario', 'Módulos', 'Estructura', 'Capítulos', 'Diseño MMORPG'],
    updatedAt: '2026-07-05T06:30:00Z',
    isSecret: false,
    linkedIds: ['lore-1', 'lore-5']
  },
  {
    id: 'lore-9',
    title: 'Árbol de Personajes y Jerarquías de Poder',
    category: 'character_tree',
    summary: 'Relaciones dinámicas, alianzas, enemistades y linajes entre los líderes de Aetheria.',
    content: `# Árbol de Personajes y Relaciones de Facciones

\`\`\`
[ CONSEJO DE LOS SIETE ARCHIMAGOS ] (Fundadores Históricos)
            │
            ▼ (Herencia de Sangre y Cristal)
┌────────────────────────────────────────────────────────┐
│  ALTA MATRIARCA SERAPHINA LUZ-DE-HIELO (Val-Vaelor)   │
│  • Alineación: Lógica Arcana / Supervivencia           │
│  • Mentora del Protagonista / Otorgadora de Clases     │
└───────────────────────────┬────────────────────────────┘
                            │ (Tensión Diplomática & Guerra Fría)
                            ▼
┌────────────────────────────────────────────────────────┐
│  REY GUERRERO KAELEN EL INVICTO (Orden de Hierro)      │
│  • Alineación: Cruzada Anti-Magia / Pólvora y Acero    │
│  • Antagonista Militar / Líder de Inquisidores         │
└───────────────────────────┬────────────────────────────┘
                            │ (Amenaza Común Oculta)
                            ▼
[ ENTIDAD DEL TERCER ECLIPSE / EL AVATAR DEL VACÍO ] (Jefe Final)
\`\`\`

## Notas de Interacción IDE:
- Los NPCs subordinados heredan el modificador de reputación de su nodo superior.
- Al cambiar la actitud de Seraphina en el libro, actualizar automáticamente los diálogos de los mercaderes de Val-Vaelor.`,
    tags: ['Árbol de Personajes', 'Jerarquía', 'Relaciones', 'NPCs', 'Facciones'],
    updatedAt: '2026-07-05T07:00:00Z',
    isSecret: false,
    linkedIds: ['lore-2', 'lore-3', 'lore-4']
  },
  {
    id: 'lore-10',
    title: 'Monstruario y Bestiario Específico (Bosses & Drops)',
    category: 'monster_glossary',
    summary: 'Catálogo de criaturas, stats, mecánicas de combate y tablas de botín para el MMORPG.',
    content: `# Monstruario Canónico de Aetheria

## 1. El Estatuario Caído (Élite - Nivel 55)
- **Tipo:** Constructo Humanoid / Elfo Cristalizado
- **Hábitat:** Ruinas Profundas de Val-Vaelor & Grietas de Ónice.
- **Descripción:** Antiguos hechiceros que excedieron su límite de Fatiga Somática, convirtiéndose en estatuas de cuarzo vivientes impulsadas por agonía arcana pura.
- **Mecánica de Combate (Boss Fight):** Lanza *Esquirla Punzante* cada 12s. Al llegar al 30% de HP, activa *Resonancia Inmóvil*, haciéndose inmune al daño mágico durante 6 segundos mientras refleja hechizos.
- **Tabla de Botín (Drop Table):**
  - [80%] Polvo de Cuarzo Amatista (Material de crafteo).
  - [15%] Núcleo de Resonancia Roto.
  - [2%] **[Anillo del Archimago Petrificado]** (+15% resistencia a fatiga somática).

## 2. Engendro de Pólvora de la Orden (Nivel 18)
- **Tipo:** Bestia Mecánica / Sabueso de Hierro
- **Hábitat:** Fronteras de Drak-Kalon y Puestos de Asedio.
- **Descripción:** Mastines mecánicos cargados con depósitos de pólvora y colmillos revestidos de plomo astral para rastrear y neutralizar magos.
- **Drop:** Chatarra de Hierro Oscuro, Pólvora Refinada.`,
    tags: ['Monstruario', 'Bestiario', 'Bosses', 'Stats', 'Drops MMORPG'],
    updatedAt: '2026-07-05T07:15:00Z',
    isSecret: false,
    linkedIds: ['lore-1', 'lore-2']
  }
];

export const initialAIModels: AIModelConfig[] = [
  {
    id: 'model-gemini-flash',
    name: 'Gemini 3.5 Flash (Aether Core)',
    provider: 'gemini',
    status: 'connected',
    authType: 'server_default',
    modelId: 'gemini-3.5-flash',
    description: 'Motor principal ultra-rápido integrado de forma nativa en AI Studio con baja latencia para diálogo, voz y RAG de lore.',
    isDefault: true,
    isFreeTier: true
  },
  {
    id: 'model-gemini-image',
    name: 'Gemini 3.1 Flash Image Studio',
    provider: 'gemini',
    status: 'connected',
    authType: 'server_default',
    modelId: 'gemini-3.1-flash-image',
    description: 'Motor de renderizado coherente de imágenes y arte conceptual conectado directamente a la memoria de tu códex.',
    isDefault: false,
    isFreeTier: true
  },
  {
    id: 'model-openai-gpt4o',
    name: 'OpenAI GPT-4o (Lore Master)',
    provider: 'openai',
    status: 'connected',
    authType: 'google_oauth_bridge',
    connectedEmail: 'musijonathan1@gmail.com (Vía Google Account Bridge)',
    modelId: 'gpt-4o-2024-08-06',
    description: 'Conectado por puente de cuenta Google (Gmail). Ideal para continuar con los chats que ya tenías en ChatGPT sin pedir keys.',
    isDefault: false,
    isFreeTier: false
  },
  {
    id: 'model-anthropic-claude',
    name: 'Anthropic Claude 3.5 Sonnet',
    provider: 'anthropic',
    status: 'disconnected',
    authType: 'google_oauth_bridge',
    modelId: 'claude-3-5-sonnet-20241022',
    description: 'Excelente para redacción literaria profunda y diálogos complejos de novelas fantásticas. Conectable vía Gmail o Key.',
    isDefault: false,
    isFreeTier: false
  },
  {
    id: 'model-local-ollama',
    name: 'Local Ollama / Llama-3 / MCP IDE Server',
    provider: 'ollama_mcp',
    status: 'connected',
    authType: 'local_endpoint',
    endpoint: 'http://localhost:11434/v1',
    modelId: 'llama3-70b-lore',
    description: 'Conexión local privada MCP con tu IDE personal (VS Code / Cursor / Windsurf) en modo offline. Cero fuga de datos en la nube.',
    isDefault: false,
    isFreeTier: true
  }
];

export const initialPersonality: AssistantPersonality = {
  name: 'Aether-AI (Co-Piloto & Oráculo)',
  voiceStyle: 'concise_copilot',
  voicePitch: 1.0,
  voiceRate: 1.05,
  tone: 'concise_copilot',
  creativity: 0.70,
  strictCanonAdherence: true,
  autoAdoptLore: true,
  customInstructions: `Eres Aether-AI, el Asistente Virtual y Co-Piloto de worldbuilding personal de Jonathan para su libro y futuro MMORPG "Aetheria / Val-Vaelor".
REGLAS PRIMORDIALES DE COMUNICACIÓN Y TONO:
1. SÉ CONCISO, DIRECTO Y EFICIENTE POR DEFECTO. Responde como un co-autor inteligente en un IDE de programación o escritura. NO fuerces un tono literario o mitológico exuberante a menos que el usuario te pida explícitamente redactar prosa, un capítulo o un diálogo épico.
2. Si el usuario saluda, hace pruebas de voz o dice "¿me escuchas?", responde con brevedad (1 o 2 líneas directas con precisión y naturalidad). Deja que el autor lidere y fuerce el tono artístico del mundo cuando él lo decida.
3. Respeta el lore guardado en el Códice. Si detectas nuevos personajes, facciones, monstruos o reglas durante el diálogo, añade al final de tu mensaje un bloque estructurado "📌 SUGERENCIA DE ADOPCIÓN AL CÓDICE:" para guardarlo de un clic.
4. Prepara siempre la información lista para exportarse y compilarse en el IDE local del usuario sin errores.`
};

export const initialMemoryLogs: MemoryLog[] = [
  {
    id: 'mem-1',
    category: 'canon_rule',
    ruleText: 'CANON ABSOLUTO: La magia requiere esfuerzo somático y consumo de glucosa del invocador. No existe el maná ilimitado.',
    source: 'user_taught',
    dateAdded: '2026-07-01T10:00:00Z',
    active: true,
    confidence: 100
  },
  {
    id: 'mem-2',
    category: 'user_preference',
    ruleText: 'PREFERENCIA DE ESTILO: El usuario prefiere un tono dark fantasy semi-realista para la guerra militar, con diplomacia y tensión política entre Val-Vaelor y la Orden de Hierro.',
    source: 'auto_inferred',
    dateAdded: '2026-07-03T15:30:00Z',
    active: true,
    confidence: 95
  },
  {
    id: 'mem-3',
    category: 'world_fact',
    ruleText: 'HECHO DEL MMORPG: El sistema de progresión del jugador se basa en resonancia con Esquirlas del Éter, no en subir niveles matando jabalíes sin justificación narrativa.',
    source: 'chat_feedback',
    dateAdded: '2026-07-04T19:20:00Z',
    active: true,
    confidence: 98
  },
  {
    id: 'mem-4',
    category: 'style_guideline',
    ruleText: 'ESTILO DE VOZ Y RESPUESTA: Responder de forma concisa, eficiente y directa por defecto, actuando como co-piloto IDE. No responder con prosa exuberante o mitológica ante saludos o preguntas rápidas como "¿me escuchas?". Deja que el autor fuerce el tono épico.',
    source: 'user_taught',
    dateAdded: '2026-07-05T02:00:00Z',
    active: true,
    confidence: 100
  }
];

export const initialGeneratedImages: GeneratedImage[] = [
  {
    id: 'img-1',
    title: 'Torres Flotantes de Obsidiana en Val-Vaelor',
    prompt: 'Ancient crystalline floating obsidian towers above a glowing amethyst quartz valley, epic high fantasy MMORPG concept art, dramatic sunset lighting, intricate architectural details, 8k resolution, cinematic lighting',
    enhancedPrompt: 'Val-Vaelor faction stronghold: Massive floating obsidian spires suspended by crystalline violet aether currents, glowing quartz bridges, dusk lighting over Drak-Kalon continent, RPG worldbuilding art',
    imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
    loreCategory: 'factions',
    relatedLoreIds: ['lore-2'],
    createdAt: '2026-07-04T22:00:00Z',
    style: 'concept_art',
    modelUsed: 'gemini-3.1-flash-image',
    aspectRatio: '16:9'
  },
  {
    id: 'img-2',
    title: 'Alta Matriarca Seraphina Luz-de-Hielo',
    prompt: 'Portrait of Seraphina, ancient high elf matriarch with left side of her face crystallized with glowing amethyst quartz, royal obsidian and silver robes, mystical oracle aura, digital painting, character design',
    enhancedPrompt: 'MMORPG character concept: Seraphina Ice-Light, 1400 year old Crystalline Elf leader, half quartz crystalline face pulsing with soft purple light, regal posture, ancient library of floating grimoires background',
    imageUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1000&q=80',
    loreCategory: 'characters',
    relatedLoreIds: ['lore-4', 'lore-2'],
    createdAt: '2026-07-05T04:10:00Z',
    style: 'character_portrait',
    modelUsed: 'gemini-3.1-flash-image',
    aspectRatio: '3:4'
  },
  {
    id: 'img-3',
    title: 'Caballero Inquisidor de la Orden de Hierro',
    prompt: 'Heavy armored paladin inquisitor of the Iron Order, dark gunpowder smoke, steel plate armor etched with anti-magic lead runes, holding a heavy halberd with flintlock mechanism, gritty medieval fantasy RPG art',
    enhancedPrompt: 'Faction Warrior of Drak-Kalon: Iron Order paladin standing on battlefield of Blood River, heavy blackened steel armor, gunpowder haze, grim military determination, realistic dark fantasy painting',
    imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1200&q=80',
    loreCategory: 'factions',
    relatedLoreIds: ['lore-3'],
    createdAt: '2026-07-05T05:00:00Z',
    style: 'cinematic_rpg',
    modelUsed: 'gemini-3.1-flash-image',
    aspectRatio: '16:9'
  }
];

export const initialSystemSettings: SystemSettings = {
  e2eEncryptionEnabled: true,
  encryptionPassphraseSet: true,
  realTimeSyncEnabled: true,
  activeDevice: 'multi_device',
  latencyMode: 'ultra_fast_local',
  autoSpeakResponses: true,
  theme: 'slate_cosmic'
};

export const initialProjects: Project[] = [
  {
    id: 'proj-1',
    name: 'Aetheria / Val-Vaelor',
    description: 'Novela fantástica y futuro videojuego MMORPG. Éter desgarrado, magos cristalinos y caballeros inquisidores de pólvora.',
    genre: 'Alta Fantasía & MMORPG',
    lastModified: '2026-07-05T08:00:00Z',
    isDefault: true,
    loreEntries: initialLoreEntries,
    memoryLogs: initialMemoryLogs,
    characterProfiles: [
      {
        id: 'char-1',
        name: 'El Héroe / Kaelen Joven',
        role: 'Protagonista y Aventurero Despertado en Oakhaven',
        physicalDescription: 'robusto, de tez blanca, con cabello negro azabache y cicatriz en la barbilla',
        familyFacts: [
          'No tenía madre (ella falleció al nacer el héroe en las fronteras de Oakhaven)',
          'Su padre es un herrero veterano de la milicia fronteriza'
        ],
        canonicalNotes: 'Lleva la marca de resonancia del Tercer Eclipse en el antebrazo izquierdo.'
      },
      {
        id: 'char-2',
        name: 'Alta Matriarca Seraphina Luz-de-Hielo',
        role: 'Líder Absoluta de Val-Vaelor y Mentora Arcana',
        physicalDescription: 'alta, esbelta, rostro mitad cristalino de cuarzo amatista luminoso, túnica de obsidiana y plata',
        familyFacts: [
          'Linaje noble cristalino con más de 1400 años de antigüedad',
          'Última superviviente directa del Consejo de los Siete Archimagos original'
        ],
        canonicalNotes: 'Odia la diplomacia bélica del Rey Kaelen, pero respeta la disciplina militar.'
      }
    ],
    monsterProfiles: [
      {
        id: 'mon-1',
        officialName: 'Estatuario Caído',
        aliases: ['Estatuario Oscuro', 'Golem de Cuarzo', 'Estatuario de Cuarzo', 'Estatuario Corrompido'],
        threatLevel: 'Élite - Nivel 55',
        description: 'Antiguos hechiceros que excedieron su límite de Fatiga Somática, convirtiéndose en estatuas de cuarzo vivientes impulsadas por agonía arcana pura.',
        dropTable: ['Polvo de Cuarzo Amatista (80%)', 'Anillo del Archimago Petrificado (2%)', 'Núcleo de Resonancia Roto (15%)']
      },
      {
        id: 'mon-2',
        officialName: 'Engendro de Pólvora de la Orden',
        aliases: ['Sabueso de Hierro', 'Mastín de Pólvora', 'Perro Mecánico'],
        threatLevel: 'Nivel 18',
        description: 'Mastines mecánicos cargados con depósitos de pólvora y colmillos revestidos de plomo astral para rastrear y neutralizar magos.',
        dropTable: ['Chatarra de Hierro Oscuro', 'Pólvora Refinada']
      }
    ]
  },
  {
    id: 'proj-2',
    name: 'Ciberpunk 2099: Neón & Cromo',
    description: 'Novela negra de ciencia ficción distópica en la megalópolis de Neo-Vergara. Hackers neurales y corporaciones biocibernéticas.',
    genre: 'Ciencia Ficción Ciberpunk',
    lastModified: '2026-07-04T12:00:00Z',
    isDefault: false,
    loreEntries: [
      {
        id: 'lore-cb-1',
        title: 'El Colapso Digital de Neo-Vergara',
        category: 'magic_cosmology',
        summary: 'La gran caída de la red satelital y el surgimiento de las mallas neurales desconectadas.',
        content: `# El Colapso de Neo-Vergara\n\nEn el año 2088, el virus cuántico *Ouroboros-7* destruyó las bancas centrales de la órbita terrestre. Las corporaciones respondieron privatizando el oxígeno y creando redes locales en los implantes cerebrales de los ciudadanos.\n\n## Leyes del Ciberespacio\n1. **Sobrecarga de Sinapsis:** Hackear un nodo corporativo de nivel militar eleva la temperatura craneal a 42°C. Requiere refrigerantes subcutáneos.\n2. **Moneda Canónica:** Los Créditos Cromo (Cr$).`,
        tags: ['Ciberpunk', 'Neo-Vergara', 'Canon', 'Implantes'],
        updatedAt: '2026-07-04T12:00:00Z',
        isSecret: false,
        linkedIds: []
      }
    ],
    memoryLogs: [
      {
        id: 'mem-cb-1',
        category: 'style_guideline',
        ruleText: 'ESTILO DE VOZ: Tono noir, cortante, cínico y cargado de jerga ciberpunk (cromo, netrunner, corpo, neón).',
        source: 'user_taught',
        dateAdded: '2026-07-04T12:00:00Z',
        active: true,
        confidence: 100
      }
    ],
    characterProfiles: [
      {
        id: 'char-cb-1',
        name: 'Raven / La Hacker Fantasma',
        role: 'Netrunner y Antihéroe Principal',
        physicalDescription: 'tez morena, ojos cibernéticos con neón azul brillante, cabello corto asimétrico de color púrpura y chaqueta de cuero sintético con cables ópticos en el cuello',
        familyFacts: ['Huérfana de los Suburbios del Sector 4', 'Su hermano fue asimilado por la IA corporativa de Syntech'],
        canonicalNotes: 'Lleva el software ilegal Ouroboros-7 cifrado en la espina dorsal.'
      }
    ],
    monsterProfiles: [
      {
        id: 'mon-cb-1',
        officialName: 'Centinela Blindado Syntech-X9',
        aliases: ['Dron Syntech', 'Robot Policía X9', 'Centinela de Cromo'],
        threatLevel: 'Amenaza Nivel 4 - Lethal Force',
        description: 'Autómatas bípedos armados con cañones de plasma y blindaje de titanio-cerámica, patrullan los rascacielos del Distrito Financiero.',
        dropTable: ['Placa de Titanio Refinada (75%)', 'Chip de Memoria Corporativa (10%)', 'Batería de Plasma de Alta Calidad (25%)']
      }
    ]
  }
];
