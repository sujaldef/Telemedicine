
import filterDoctors from "../../utils/filterDoctors.js";

/**
 *  @query   symptomId=123abc&city=Delhi&date=2025-10-25&mode=online/offline
 * @desc    Find available doctors based on patient symptoms, city, and selected date
 */
const getAvailableDoctors = async (req, res) => {
  try {
    const { symptomId, city, date, mode = "online" } = req.query;
    ///add the filter according to citys
    // Basic validation
    if (!symptomId || !city || !date) {
      return res.status(400).json({
        success: false,
        message: "symptomId, city, and date are required.",
      });
    }

    // Call utility function properly (pass as object)
    //city and mode ko to abhi aese hi pass kiya hiu
    
    const availableDoctors = await filterDoctors({ symptomId, city, date, mode });
    console.log(availableDoctors)
    //  If no doctor available
    if (!availableDoctors || availableDoctors.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No doctors available for the given criteria.",
      });
    }

    //  Success response
    return res.status(200).json({
      success: true,
      count: availableDoctors.length,
      availableDoctors,
    });

  } catch (error) {
    console.error(" Error in getAvailableDoctors controller:", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export default getAvailableDoctors;
