import express from "express";
import { getNavbar, upsertNavbar } from "../controllers/navbarController.js";
import upload from "../middleware/upload.js";

const router = express.Router();

router.get("/", getNavbar);
router.put("/", upload.any(), upsertNavbar);

export default router;
