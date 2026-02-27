import Navbar from "../models/navbar.js";
import { uploadToCloudinary } from "../utils/cloudinaryHelper.js";

/* ----------------------------------
1️⃣ Create or Update Navbar (Admin)
---------------------------------- */
export const upsertNavbar = async (req, res) => {
  try {
    const updateData = { ...req.body };

    // Handle nested array parsing if sent as string
    if (typeof updateData.links === 'string') {
      updateData.links = JSON.parse(updateData.links);
    }

    if (req.files) {
      for (const file of req.files) {
        if (file.fieldname === 'logo') {
          const result = await uploadToCloudinary(file.buffer, "navbar");
          updateData.logo = result.secure_url;
        }
      }
    }

    const navbar = await Navbar.findOneAndUpdate(
      {},
      updateData,
      {
        new: true,
        upsert: true,
        runValidators: true
      }
    );

    res.status(200).json({
      success: true,
      message: "Navbar updated successfully",
      data: navbar
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


/* ----------------------------------
2️⃣ Get Navbar (Frontend)
---------------------------------- */
export const getNavbar = async (req, res) => {
  try {
    const navbar = await Navbar.findOne();

    if (!navbar) {
      return res.status(404).json({
        success: false,
        message: "Navbar not found"
      });
    }

    res.status(200).json({
      success: true,
      data: navbar
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};