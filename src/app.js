import express from "express";
import path from "path";
import { app as electronApp } from "electron";

import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Route
import fileSharingRoute from "./route/fileSharing.route.js";
import dashboardRoute from "./route/dashboard.route.js";
import fs from "fs";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const uploadPath = path.join(electronApp.getPath("userData"), "UploadFiles");

// Create a folder automatically if it does not exist
if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true });
}

// Set engine
app.set("view engine", "ejs");
// Set folder
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

app.use("/files", express.static(uploadPath));
app.use("/api/v1/dashboard", dashboardRoute);
app.use("/api/v1/send-files", fileSharingRoute);

export default app;
