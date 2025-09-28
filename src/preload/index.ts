import { contextBridge, ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'

// Custom APIs for renderer
const api = {}

// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)

    // Phơi bày một API an toàn ra ngoài `window` object trong Renderer Process
    contextBridge.exposeInMainWorld('electronAPI', {
      // Hàm này sẽ gọi vào ipcMain.handle('get-system-stats') ở Main Process
      getSystemStats: () => ipcRenderer.invoke('get-system-stats')
    })
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = electronAPI
  // @ts-ignore (define in dts)
  window.api = api
}
