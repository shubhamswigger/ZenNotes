const { app, BrowserWindow, Tray, Menu, globalShortcut, screen } = require('electron');
const path = require('path');

let mainWindow;
let tray;

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 420,
        height: 600,
        show: true, // Show immediately on startup
        frame: false,
        resizable: false,
        alwaysOnTop: true,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true
        }
    });
    // Position at bottom right initially
    const display = screen.getPrimaryDisplay();
    const { width, height } = display.workAreaSize;
    mainWindow.setPosition(width - 440, height - 620);
    mainWindow.loadFile('index.html');

    // Hide when clicking outside
    mainWindow.on('blur', () => {
        mainWindow.hide();
    });
}

function toggleWindow() {
    if (mainWindow.isVisible()) {
        mainWindow.hide();
    } else {
        const { x, y } = screen.getCursorScreenPoint();
        // Position near cursor or at a fixed spot (bottom right)
        const display = screen.getPrimaryDisplay();
        const { width, height } = display.workAreaSize;
        
        mainWindow.setPosition(width - 440, height - 620);
        mainWindow.show();
        mainWindow.focus();
    }
}

const gotTheLock = app.requestSingleInstanceLock();

if (!gotTheLock) {
    app.quit();
} else {
    app.on('second-instance', (event, commandLine, workingDirectory) => {
        // Someone tried to run a second instance, we should focus our window.
        if (mainWindow) {
            if (mainWindow.isMinimized()) mainWindow.restore();
            if (!mainWindow.isVisible()) mainWindow.show();
            mainWindow.focus();
        }
    });

    app.whenReady().then(() => {
        // Set ID for notifications on Windows
        if (process.platform === 'win32') {
            app.setAppUserModelId('com.zennotes.app');
        }
        
        createWindow();

        // Create Tray Icon
        tray = new Tray(path.join(__dirname, 'icon.png'));
        const contextMenu = Menu.buildFromTemplate([
            { label: 'Show App', click: () => mainWindow.show() },
            { type: 'separator' },
            { label: 'Quit', click: () => app.quit() }
        ]);
        tray.setToolTip('ZenNotes');
        tray.setContextMenu(contextMenu);
        tray.on('click', toggleWindow);

        // Register Global Shortcut (Alt + Shift + N)
        globalShortcut.register('Alt+Shift+N', toggleWindow);

        console.log('ZenNotes Desktop is running. Press Alt+Shift+N to popup!');
    });

    app.on('window-all-closed', () => {
        if (process.platform !== 'darwin') app.quit();
    });
}
