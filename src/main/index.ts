import { app, shell, BrowserWindow, ipcMain, powerMonitor } from 'electron'
import { join } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import icon from '../../resources/icon.png?asset'
const checkDiskSpace = require('check-disk-space').default
import os from 'os'

function createWindow(): void {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 900,
    height: 670,
    show: false,
    autoHideMenuBar: true,
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false
    }

    // height: 900,
    // width: 1200,
    // autoHideMenuBar: true,
    // icon: './lib/images/icon.png',
    // webPreferences: {
    //   preload: join(__dirname, '../preload/index.js'),
    //   sandbox: false
    // }
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow.show()
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  // HMR for renderer base on electron-vite cli.
  // Load the remote URL for development or the local html file for production.
  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  // Set app user model id for windows
  electronApp.setAppUserModelId('com.electron')

  // Default open or close DevTools by F12 in development
  // and ignore CommandOrControl + R in production.
  // see https://github.com/alex8088/electron-toolkit/tree/master/packages/utils
  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  // IPC test
  ipcMain.on('ping', () => console.log('pong'))

  createWindow()

  app.on('activate', function () {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })

  // Lắng nghe yêu cầu 'get-system-stats' từ Renderer Process
  ipcMain.handle('get-system-stats', async () => {
    try {
      // 1. Lấy thông tin RAM
      const totalMem = os.totalmem()
      const freeMem = os.freemem()
      const usedMem = totalMem - freeMem

      // 2. Lấy thông tin ổ đĩa (ví dụ ổ C: trên Windows)
      const diskPath = os.platform() === 'win32' ? 'C:' : '/'
      const disk = await checkDiskSpace(diskPath)

      // 3. Lấy thông tin pin
      const battery = {
        charging: await powerMonitor.isOnBatteryPower(),
        percent: await powerMonitor.getSystemIdleTime()
      }
      const systemInfo = await powerMonitor.getSystemIdleState(1)
      // const batteryLevel = 85

      console.log('>>battery', battery, systemInfo)

      return {
        ram: {
          totalGb: totalMem / 1024 ** 3,
          usedGb: usedMem / 1024 ** 3
        },
        disk: {
          totalGb: disk.size / 1024 ** 3,
          usedGb: (disk.size - disk.free) / 1024 ** 3
        },
        battery: {
          charging: await powerMonitor.isOnBatteryPower(),
          percent: 'Can not get' // Using a simulated value
        }
      }
    } catch (error) {
      console.error('Failed to get system stats:', error)
      return null
    }
  })
})

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and require them here.
