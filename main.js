import { app, BrowserWindow, shell } from "electron";
import path from "path";
import "./src/server.js";

let mainWindow;

const createWindow = () => {
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
  });

  // Point to your local Express server
  mainWindow.loadURL("http://localhost:3000/api/v1/dashboard").catch((err) => {
    console.error(`Failed to load retrying ${err}`);
    mainWindow.reload();
  });

  mainWindow.on("closed", () => {
    mainWindow = null;
  });
};

app.whenReady().then(() => {
  createWindow();
});

// Handle closing app
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
