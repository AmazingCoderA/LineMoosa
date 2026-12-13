'use strict';

const { app, BrowserWindow, shell } = require('electron');
const path = require('path');

app.setAppUserModelId('org.codeberg.burgerbird.linemoosa');

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 360,
    minHeight: 560,
    backgroundColor: '#070b18',
    autoHideMenuBar: true,
    title: 'LineMoosa',
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  win.loadFile(path.join(__dirname, '..', 'www', 'index.html'));

  win.webContents.setWindowOpenHandler(function (details) {
    shell.openExternal(details.url);
    return { action: 'deny' };
  });

  win.webContents.on('will-navigate', function (event, url) {
    if (!url.startsWith('file:') && !url.startsWith('https://amazingcodera.github.io') &&
        !url.startsWith('https://burgerbird.codeberg.page')) {
      event.preventDefault();
      shell.openExternal(url);
    }
  });
}

app.whenReady().then(function () {
  createWindow();
  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit();
});
