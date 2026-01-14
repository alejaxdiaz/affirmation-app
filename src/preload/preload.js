const { contextBridge, ipcRenderer } = require('electron');

console.log("Preload loaded successfully");

contextBridge.exposeInMainWorld('api', {
    getQuotes: () => ipcRenderer.invoke('get-quotes'),
    send: (channel, data) => {
        let validChannels = ["close-app", "toggle-always-on-top"];
        if (validChannels.includes(channel)) {
            ipcRenderer.send(channel, data);
        }
    }
});
