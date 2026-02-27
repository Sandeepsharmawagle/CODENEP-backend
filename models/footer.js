import mongoose from "mongoose";

/* ---------------- Link Schema ---------------- */
const linkSchema = new mongoose.Schema({
  label: {
    type: String,
    required: true,
    trim: true
  },
  href: {
    type: String,
    required: true,
    trim: true
  }
});

/* ---------------- Contact Info Schema ---------------- */
const contactInfoSchema = new mongoose.Schema({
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
  }
});

/* ---------------- Social Schema ---------------- */
const socialSchema = new mongoose.Schema({
  platform: {
    type: String,
    required: true,
    lowercase: true,
    trim: true
  },
  url: {
    type: String,
    required: true,
    trim: true
  }
});

/* ---------------- Footer Main Schema ---------------- */
const footerSchema = new mongoose.Schema(
  {
    brandName: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true
    },
    quickLinks: [linkSchema],
    projectLinks: [linkSchema],
    contactInfo: contactInfoSchema,
    socials: [socialSchema],
    copyright: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);

export default mongoose.model("Footer", footerSchema);