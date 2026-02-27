import mongoose from "mongoose";

const socialSchema = new mongoose.Schema({
  platform: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  url: {
    type: String,
    required: true,
    trim: true
  }
});

const contactSchema = new mongoose.Schema(
  {
    sectionTitle: {
      type: String,
      required: true,
      trim: true
    },
    sectionSubtitle: {
      type: String,
      required: true,
      trim: true
    },
    address: {
      type: String,
      required: true
    },
    phone: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true
    },
    mapEmbed: {
      type: String,
      required: true
    },
    socials: [socialSchema]
  },
  { timestamps: true }
);

export default mongoose.model("Contact", contactSchema);