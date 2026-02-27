import express from "express";
import { getProjectSection, getProjectById, addProject, updateProject, deleteProject, upsertProjectSection } from "../controllers/projectsController.js";
import { verifyAdmin } from "../controllers/authController.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// Public
router.get("/", getProjectSection);
router.get("/:id", getProjectById);

// Admin Protected
router.post("/", verifyAdmin, upload.any(), addProject);
router.put("/section", verifyAdmin, upload.any(), upsertProjectSection); // full section update
router.put("/:id", verifyAdmin, upload.any(), updateProject);
router.delete("/:id", verifyAdmin, deleteProject);

export default router;
