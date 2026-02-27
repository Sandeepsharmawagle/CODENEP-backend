import express from "express";
import { getContact, upsertContact } from "../controllers/contactController.js";

const router = express.Router();

router.get("/", getContact);
router.put("/", upsertContact);

export default router;
