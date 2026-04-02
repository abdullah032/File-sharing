import express from "express";

// Controllers
import dashboardHandler from "../controller/fileShare/dashboard.controller.js";

const router = express.Router();

router.get("/", dashboardHandler);

export default router;
