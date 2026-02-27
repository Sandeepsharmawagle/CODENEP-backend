import mongoose from "mongoose";

/* -------- Link Schema -------- */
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
  },
  hasDropdown: {
    type: Boolean,
    default: false
  }
});

/* -------- Navbar Main Schema -------- */
const navbarSchema = new mongoose.Schema(
  {
    logo: {
      type: String,
      required: true
    },
    brandName: {
      type: String,
      required: true,
      trim: true
    },
    links: [linkSchema]
  },
  { timestamps: true }
);

export default mongoose.model("Navbar", navbarSchema);