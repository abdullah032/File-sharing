import multer from "multer";
import path from "path";
import mimeTypes from "../utils/mimeTypes.js";
import fs from "fs";
import { app } from "electron";

const uploadPath = path.join(app.getPath("desktop"), "UploadedFiles");

if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true });
}

function fileFilter(req, file, cb) {
  const allowedTypes = mimeTypes();

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      new Error(`Invalid file type: We don't accept ${file.mimetype} files`),
      false,
    );
  }
}

// path.join(import.meta.dirname, "..", "files");
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  },
});

export default multer({ storage, fileFilter });
