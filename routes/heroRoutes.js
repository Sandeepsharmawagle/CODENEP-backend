import express from "express";
import { getHero, upsertHero } from "../controllers/heroController.js";
import upload from "../middleware/upload.js";

const router = express.Router();

router.get("/", getHero);
router.put("/", upload.any(), upsertHero);

export default router;