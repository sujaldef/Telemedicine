//yha se lab create hogi and ye request admin ke pass jyege and then wo verfiy krenge
import Lab from "../../models/lab.model.js";

const createLab = async (req, res) => {
  try {
    const { labName, licenseNumber, testsAvailable, longitude, latitude } =
      req.body;

    
    if (!labName || !licenseNumber) {
      return res.status(400).json({
        success: false,
        message: "Lab name and license number are required.",
      });
    }

    if (!testsAvailable || testsAvailable.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide at least one available test.",
      });
    }

    //Validate coordinates
    if (!longitude || !latitude) {
      return res.status(400).json({
        success: false,
        message: "Location coordinates (longitude and latitude) are required.",
      });
    }

    //  Convert to numbers and validate
    const lng = parseFloat(longitude);
    const lat = parseFloat(latitude);

    if (isNaN(lng) || isNaN(lat)) {
      return res.status(400).json({
        success: false,
        message: "Invalid coordinates. Must be valid numbers.",
      });
    }

    //  Validate coordinate ranges
    if (lng < -180 || lng > 180 || lat < -90 || lat > 90) {
      return res.status(400).json({
        success: false,
        message: "Coordinates out of valid range. Longitude: -180 to 180, Latitude: -90 to 90",
      });
    }

    // Check for duplicate license
    const existingLab = await Lab.findOne({ licenseNumber });
    if (existingLab) {
      return res.status(409).json({
        success: false,
        message: "A lab with this license number already exists.",
      });
    }

    const lab = await Lab.create({
      labName,
      licenseNumber,
      testsAvailable,
      location: {
        type: "Point",
        coordinates: [lng, lat], // ✅ Use parsed numbers
      },
    });

    return res.status(201).json({
      success: true,
      message: "Lab registered successfully. Awaiting admin verification.",
      lab,
    });
  } catch (error) {
    console.error("Error creating lab:", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal server error.",
      error: error.message,
    });
  }
};

export default createLab;