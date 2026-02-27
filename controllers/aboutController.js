import About from "../models/about.js";
import { uploadToCloudinary } from "../utils/cloudinaryHelper.js";

/* ----------------------------------
1️⃣ Create or Update About Section
---------------------------------- */
export const upsertAbout = async (req, res) => {
  try {
    const updateData = { ...req.body };

    // Handle files if uploaded
    if (req.files) {
      for (const file of req.files) {
        if (file.fieldname === 'image') {
          const result = await uploadToCloudinary(file.buffer, "about");
          updateData.image = result.secure_url;
        }
      }
    }

    const about = await About.findOneAndUpdate(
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
      message: "About section updated successfully",
      data: about
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* ----------------------------------
2️⃣ Get About (Frontend)
---------------------------------- */
export const getAbout = async (req, res) => {
  try {
    const about = await About.findOne();

    if (!about) {
      return res.status(404).json({
        success: false,
        message: "About section not found"
      });
    }

    res.status(200).json({
      success: true,
      data: about
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};