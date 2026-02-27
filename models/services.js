import mongoose from "mongoose";

/* ---------------- Service Schema ---------------- */
const serviceSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true
  },
  icon: {
    type: String,
    required: true,
    trim: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  image: {
    type: String,
    required: true
  }
});

/* ---------------- Section Schema ---------------- */
const serviceSectionSchema = new mongoose.Schema(
  {
    sectionTitle: {
      type: String,
      required: true,
      trim: true
    },
    sectionSubtitle: {
      type: String,
      trim: true
    },
    services: [serviceSchema]
  },
  { timestamps: true }
);

export default mongoose.model("ServiceSection", serviceSectionSchema);