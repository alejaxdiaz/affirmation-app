const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

function createWindow() {
    const preloadPath = path.join(__dirname, '../preload/preload.js');
    console.log("Preload Path:", preloadPath);

    const win = new BrowserWindow({
        width: 420,  // Slightly wider for the terminal layout
        height: 250, // Proportional height
        frame: false,
        resizable: false,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            preload: preloadPath,
            sandbox: false // Ensure node require works if needed
        },
        backgroundColor: '#2e1a47',
        icon: path.join(__dirname, '../../assets/icon.png'),
        alwaysOnTop: false
    });

    win.loadFile(path.join(__dirname, '../renderer/index.html'));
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
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

const quotes = require('../data/quotes.json');

ipcMain.on('close-app', () => {
    app.quit();
});

ipcMain.on('toggle-always-on-top', (event, shouldBeOnTop) => {
    const win = BrowserWindow.getFocusedWindow();
    if (win) {
        win.setAlwaysOnTop(shouldBeOnTop);
    }
});

ipcMain.handle('get-quotes', () => {
    return quotes;
});
