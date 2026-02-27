import Hero from "../models/hero.js";
import { uploadToCloudinary } from "../utils/cloudinaryHelper.js";

/* ----------------------------------
1️⃣ Create or Update Hero (Admin)
---------------------------------- */
export const upsertHero = async (req, res) => {
  try {
    const updateData = { ...req.body };

    // Handle files if uploaded
    if (req.files) {
      for (const file of req.files) {
        if (file.fieldname === 'backgroundImage') {
          const result = await uploadToCloudinary(file.buffer, "hero");
          updateData.backgroundImage = result.secure_url;
        }
      }
    }

    const hero = await Hero.findOneAndUpdate(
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
      message: "Hero section updated successfully",
      data: hero
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


/* ----------------------------------
2️⃣ Get Hero (Frontend)
---------------------------------- */
export const getHero = async (req, res) => {
  try {
    const hero = await Hero.findOne();

    if (!hero) {
      return res.status(404).json({
        success: false,
        message: "Hero section not found"
      });
    }

    res.status(200).json({
      success: true,
      data: hero
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};