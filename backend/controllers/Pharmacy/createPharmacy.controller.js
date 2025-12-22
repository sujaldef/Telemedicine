import Pharmacy from "../../models/pharmacy.model.js";

const addPharmacy = async (req, res) => {
  try {
    const {
      pharmacyName,
      ownerName,
      email,
      location,
      contactNumber,
      licenseNumber,
      documentUrl,
    } = req.body;
    if (!pharmacyName || !ownerName || !location || !licenseNumber)
      return res.status(400).json({
        success: false,
        message: "All Fields is required",
      });

    const pharmacy = await Pharmacy.create({
      pharmacyName,
      ownerName,
      email,
      location,
      contactNumber,
      licenseNumber,
      documentUrl,
    });

    return res.status(200).json({
      success: true,
      message: "Pharmacy is created successfully",
      pharmacy,
    });
  } catch (error) {
    console.log("Error in Add Pharmacy Controller.....",error.message);
    return res.status(500).json({
      success: false,
      message:"Internal Server Error",
    });
  }
};

export default addPharmacy;
