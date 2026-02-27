import ServiceSection from "../models/services.js";

/* ----------------------------------
1️⃣ Create or Update Services Section
---------------------------------- */
export const upsertServiceSection = async (req, res) => {
  try {
    const section = await ServiceSection.findOneAndUpdate(
      {},
      req.body,
      {
        new: true,
        upsert: true,
        runValidators: true
      }
    );

    res.status(200).json({
      success: true,
      message: "Services section updated successfully",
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
2️⃣ Get Services Section
---------------------------------- */
export const getServiceSection = async (req, res) => {
  try {
    const section = await ServiceSection.findOne();

    if (!section) {
      return res.status(404).json({
        success: false,
        message: "Services section not found"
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