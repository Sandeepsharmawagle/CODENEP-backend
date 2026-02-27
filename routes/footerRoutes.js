import express from "express";
import { getFooter, upsertFooter } from "../controllers/footerController.js";

const router = express.Router();

router.get("/", getFooter);
router.put("/", upsertFooter);

export default router;
