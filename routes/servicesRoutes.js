import express from "express";
import { getServiceSection, upsertServiceSection } from "../controllers/servicesController.js";

const router = express.Router();

router.get("/", getServiceSection);
router.put("/", upsertServiceSection);

export default router;
