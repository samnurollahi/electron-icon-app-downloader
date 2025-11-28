const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("myApi", {
  selectFileOrApp: async () => await ipcRenderer.invoke("selectFileOrApp"),
  saveIconInDesktop: async (dataURL) =>
    await ipcRenderer.invoke("saveIconInDesktop", dataURL),
});
