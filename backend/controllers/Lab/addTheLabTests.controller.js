import Lab from "../../models/lab.model.js";


const updateLabTests = async (req, res) => {
  try {
    const { labId } = req.params;
    const { testsAvailable } = req.body;

    if (!testsAvailable || testsAvailable.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide at least one test to add or update.",
      });
    }

    // Find lab
    const lab = await Lab.findById(labId);
    if (!lab) {
      return res.status(404).json({
        success: false,
        message: "Lab not found.",
      });
    }

    // Merge or replace (you can choose)
    const updatedTests = Array.from(
      new Set([...(lab.testsAvailable || []), ...testsAvailable])
    );

    lab.testsAvailable = updatedTests;
    await lab.save();

    return res.status(200).json({
      success: true,
      message: "Lab tests updated successfully.",
      testsAvailable: lab.testsAvailable,
    });
  } catch (error) {
    console.error("Error updating lab tests:", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal server error.",
      error: error.message,
    });
  }
};

export default updateLabTests;
