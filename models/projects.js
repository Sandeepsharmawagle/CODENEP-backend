import mongoose from "mongoose";

/* ---------------- Floor Plan Schema ---------------- */
const floorPlanSchema = new mongoose.Schema({
  image: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  }
});

/* ---------------- Project Schema ---------------- */
const projectSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  location: String,
  price: String,
  type: String,
  status: String,
  image: String,
  bannerImage: String,
  aboutImage: String,
  area: String,
  bedrooms: String,
  bathrooms: String,
  about: String,
  aboutDetails: String,
  amenities: [String],
  floorPlans: [floorPlanSchema],
  gallery: [String],
  enquiryImage: String,
  developer: String,
  possession: String
});

/* ---------------- Project Section Schema ---------------- */
const projectSectionSchema = new mongoose.Schema(
  {
    sectionTitle: {
      type: String,
      required: true
    },
    sectionSubtitle: {
      type: String
    },
    projects: [projectSchema]
  },
  { timestamps: true }
);

export default mongoose.model("ProjectSection", projectSectionSchema);