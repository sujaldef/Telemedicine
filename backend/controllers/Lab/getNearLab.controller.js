import Lab from "../../models/lab.model.js";

const getNearbyLabs = async (req, res) => {
  try {
    const  maxDistance = 10000;//  Allow custom maxDistance 10km ke ander ke

    const { longitude, latitude } = req.query; 

    if (!longitude || !latitude) {
      return res.status(400).json({
        success: false,
        message: "Longitude and Latitude are required",
      });
    }

    const lng = parseFloat(longitude);
    const lat = parseFloat(latitude);
    const distance = parseFloat(maxDistance);

    //  Validate coordinates
    if (isNaN(lng) || isNaN(lat)) {
      return res.status(400).json({
        success: false,
        message: "Invalid coordinates. Must be valid numbers.",
      });
    }

    const labs = await Lab.find({
      location: {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: [lng, lat],
          },
          $maxDistance: distance, // in meters
        },
      },
      verified: true,
    });

    return res.status(200).json({
      success: true,
      count: labs.length,
      maxDistance: `${distance / 1000} km`,
      data: labs,
    });
  } catch (error) {
    console.log("Error in Get Nearby labs controller:", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

export default getNearbyLabs;
