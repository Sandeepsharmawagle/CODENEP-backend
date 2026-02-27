import mongoose from "mongoose";

const heroSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    subtitle: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true
    },
    backgroundImage: {
      type: String,
      required: true
    },
    ctaText: {
      type: String,
      required: true
    },
    ctaLink: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);

export default mongoose.model("Hero", heroSchema);