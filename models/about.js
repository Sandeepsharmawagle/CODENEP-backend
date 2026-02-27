import mongoose from "mongoose";

const statSchema = new mongoose.Schema({
  label: {
    type: String,
    required: true,
    trim: true
  },
  value: {
    type: String,
    required: true,
    trim: true
  }
});

const aboutSchema = new mongoose.Schema(
  {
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
    },
    experience: {
      type: String,
      required: true
    },
    customers: {
      type: String,
      required: true
    },
    sales: {
      type: String,
      required: true
    },
    stats: [statSchema]
  },
  { timestamps: true }
);

export default mongoose.model("About", aboutSchema);