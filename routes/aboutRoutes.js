import express from "express";
import { getAbout, upsertAbout } from "../controllers/aboutController.js";
import upload from "../middleware/upload.js";

const router = express.Router();

router.get("/", getAbout);
router.put("/", upload.any(), upsertAbout);

export default router;
