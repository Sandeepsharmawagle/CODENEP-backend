import Contact from "../models/contact.js";

/*
-----------------------------------------
1️⃣  Create OR Update Contact (Admin)
-----------------------------------------
*/
export const upsertContact = async (req, res) => {
  try {
    const updatedContact = await Contact.findOneAndUpdate(
      {},                // find first document
      req.body,          // update with new data
      {
        new: true,       // return updated document
        upsert: true,    // create if not exists
        runValidators: true
      }
    );

    res.status(200).json({
      success: true,
      message: "Contact section updated successfully",
      data: updatedContact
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
2️⃣  Get Contact (Frontend)
-----------------------------------------
*/
export const getContact = async (req, res) => {
  try {
    const contact = await Contact.findOne();

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact section not found"
      });
    }

    res.status(200).json({
      success: true,
      data: contact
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
3️⃣  Delete Contact (Optional)
-----------------------------------------
*/
export const deleteContact = async (req, res) => {
  try {
    await Contact.findOneAndDelete();

    res.status(200).json({
      success: true,
      message: "Contact section deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};