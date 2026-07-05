const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');
const { spawn } = require('child_process');
const http = require('http');

let mainWindow;
let serverProcess;
const PORT = process.env.PORT || 3000;

// Helper to check if local server is responsive
function checkServerReady(url, timeout = 15000) {
  const start = Date.now();
  return new Promise((resolve) => {
    const interval = setInterval(() => {
      http.get(url, (res) => {
        if (res.statusCode === 200 || res.statusCode === 304 || res.statusCode === 404) {
          clearInterval(interval);
          resolve(true);
        }
      }).on('error', () => {
        if (Date.now() - start > timeout) {
          clearInterval(interval);
          resolve(false);
        }
      });
    }, 300);
  });
}

// Launch compiled server.cjs in production desktop mode
function startBackendServer() {
  const serverPath = path.join(__dirname, 'dist', 'server.cjs');
  console.log('🌌 [MythosCore Desktop] Invocando servidor local desde:', serverPath);
  
  const env = { ...process.env, NODE_ENV: 'production', PORT: String(PORT) };
  
  serverProcess = spawn(process.execPath, [serverPath], {
    env,
    stdio: 'inherit'
  });

  serverProcess.on('error', (err) => {
    console.error('🌌 [MythosCore Desktop] Error al arrancar el backend local:', err);
  });
}

async function createWindow() {
  // 1. Iniciar servidor de backend local
  startBackendServer();

  // 2. Esperar a que el puerto local esté listo
  console.log(`🌌 [MythosCore Desktop] Esperando al oráculo en http://localhost:${PORT}...`);
  await checkServerReady(`http://localhost:${PORT}/api/health`);

  // 3. Crear ventana nativa de escritorio
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 920,
    minWidth: 1024,
    minHeight: 700,
    title: 'MythosCore - Oráculo & Grimorio Literario (Desktop Suite)',
    backgroundColor: '#0d0a08',
    show: false, // Evitar flash blanco inicial
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  // Cargar aplicación local
  mainWindow.loadURL(`http://localhost:${PORT}`);

  // Mostrar suavemente al estar lista
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
    mainWindow.focus();
  });

  // Manejar enlaces externos para que abran en el navegador web del sistema operativo (Edge/Chrome/Safari)
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('http:') || url.startsWith('https:')) {
      if (!url.includes(`localhost:${PORT}`)) {
        shell.openExternal(url);
        return { action: 'deny' };
      }
    }
    return { action: 'allow' };
  });

  // Configurar menú nativo de la ventana
  const template = [
    {
      label: 'Grimorio',
      submenu: [
        { label: 'Recargar Oráculo', role: 'reload' },
        { label: 'Forzar Recarga Completa', role: 'forceReload' },
        { type: 'separator' },
        { label: 'Salir de MythosCore', role: 'quit' }
      ]
    },
    {
      label: 'Ver',
      submenu: [
        { label: 'Pantalla Completa (Inmersión Literaria)', role: 'togglefullscreen' },
        { label: 'Aumentar Tamaño', role: 'zoomIn' },
        { label: 'Disminuir Tamaño', role: 'zoomOut' },
        { label: 'Restaurar Zoom', role: 'resetZoom' },
        { type: 'separator' },
        { label: 'Consola de Alquimia (DevTools)', role: 'toggleDevTools' }
      ]
    },
    {
      label: 'Oráculo IA',
      submenu: [
        {
          label: 'Guía de Modelos Gemini 2.5 / 3.5',
          click: async () => {
            await shell.openExternal('https://ai.google.dev/gemini-api/docs');
          }
        }
      ]
    }
  ];

  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (serverProcess) {
    serverProcess.kill('SIGINT');
  }
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('before-quit', () => {
  if (serverProcess) {
    serverProcess.kill('SIGINT');
  }
});
