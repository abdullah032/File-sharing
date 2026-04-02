import express from "express";

// Controller
import getHandler from "../controller/fileShare/handlerGetFS.controller.js";
import postHandler from "../controller/fileShare/handlerPostFS.controller.js";

// Middleware
import multerMiddleware from "../middleware/multer.middleware.js";

const router = express.Router();

router.get("/", getHandler);

router.post("/", postHandler);

export default router;
