import mongoose from "mongoose";

/* ---------------- Testimonial Schema ---------------- */
const testimonialSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  role: {
    type: String,
    required: true,
    trim: true
  },
  image: {
    type: String,
    required: true
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  text: {
    type: String,
    required: true
  }
});

/* ---------------- Section Schema ---------------- */
const testimonialSectionSchema = new mongoose.Schema(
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
    testimonials: [testimonialSchema]
  },
  { timestamps: true }
);

export default mongoose.model("TestimonialSection", testimonialSectionSchema);