import Footer from "../models/footer.js";

/*
-----------------------------------------
1️⃣ Create or Update Footer (Admin)
-----------------------------------------
*/
export const upsertFooter = async (req, res) => {
  try {
    const footer = await Footer.findOneAndUpdate(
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
      message: "Footer updated successfully",
      data: footer
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


/*
-----------------------------------------
2️⃣ Get Footer (Frontend)
-----------------------------------------
*/
export const getFooter = async (req, res) => {
  try {
    const footer = await Footer.findOne();

    if (!footer) {
      return res.status(404).json({
        success: false,
        message: "Footer not found"
      });
    }

    res.status(200).json({
      success: true,
      data: footer
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};