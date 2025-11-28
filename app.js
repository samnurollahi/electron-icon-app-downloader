const path = require("path");
const fs = require("fs");

const electron = require("electron");

const menu = new electron.Menu.buildFromTemplate([
  {
    label: "site",
    click: () => {
      electron.shell.openExternal("https://google.com");
    },
  },
  {
    role: "toggleDevTools",
  },
  {
    role: "quit",
  },
]);

const main = () => {
  const mainWindow = new electron.BrowserWindow({
    width: 400,

    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
    },
  });

  mainWindow.setMenu(menu);
  mainWindow.loadFile("./views/index.html");
};

electron.app
  .whenReady()
  .then(() => {
    main();
  })
  .catch((err) => console.log(err));

electron.ipcMain.handle("selectFileOrApp", async () => {
  const result = await electron.dialog.showOpenDialog();
  const icon = await electron.app.getFileIcon(result.filePaths[0]);
  return icon.toDataURL();
});
electron.ipcMain.handle("saveIconInDesktop", async (e, dataURL) => {
  console.log(dataURL);
  const base64 = dataURL.split("base64,").pop();
  const result = fs.writeFileSync(
    path.join(electron.app.getPath("desktop"), "icon.png"),
    base64,
    {
      encoding: "base64",
    }
  );
  return result;
});
