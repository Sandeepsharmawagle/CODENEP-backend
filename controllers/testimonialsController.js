import TestimonialSection from "../models/testimonials.js";
import { uploadToCloudinary } from "../utils/cloudinaryHelper.js";

export const upsertTestimonialSection = async (req, res) => {
  try {
    const updateData = { ...req.body };

    // Handle nested array of files for testimonials
    if (req.files && req.files.length > 0) {
      // If we are passing the entire sections array stringified, we must parse it first
      if (typeof updateData.testimonials === 'string') {
        updateData.testimonials = JSON.parse(updateData.testimonials);
      }

      for (const file of req.files) {
        // Expected fieldname format like `testimonials[0].image`
        const match = file.fieldname.match(/testimonials\[(\d+)\]\.image/);
        if (match && updateData.testimonials) {
          const index = parseInt(match[1]);
          const result = await uploadToCloudinary(file.buffer, "testimonials");
          if (updateData.testimonials[index]) {
            updateData.testimonials[index].image = result.secure_url;
          }
        }
      }
    }

    const section = await TestimonialSection.findOneAndUpdate(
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
      message: "Testimonials section updated successfully",
      data: section
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


/* ----------------------------------
2️⃣ Get Testimonials Section
---------------------------------- */
export const getTestimonialSection = async (req, res) => {
  try {
    const section = await TestimonialSection.findOne();

    if (!section) {
      return res.status(404).json({
        success: false,
        message: "Testimonials section not found"
      });
    }

    res.status(200).json({
      success: true,
      data: section
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};