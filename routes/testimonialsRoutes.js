import express from "express";
import { getTestimonialSection, upsertTestimonialSection } from "../controllers/testimonialsController.js";
import upload from "../middleware/upload.js";

const router = express.Router();

router.get("/", getTestimonialSection);
router.put("/", upload.any(), upsertTestimonialSection);

export default router;
