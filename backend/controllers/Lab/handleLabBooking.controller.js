import LabBooking from "../../models/labBooking.model.js";

const handleLabBooking = async (req, res) => {
  try {
    const labId = req.user.id;
    const { bookingId, action } = req.body; // action: "accept" | "reject"

    const booking = await LabBooking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ success: false, message: "Booking not found." });
    }

    if (booking.labId.toString() !== labId) {
      return res.status(403).json({ success: false, message: "Unauthorized access." });
    }

    booking.status = action === "accept" ? "processing" : "cancelled";
    await booking.save();

    return res.status(200).json({
      success: true,
      message: `Booking ${action === "accept" ? "accepted" : "rejected"} successfully.`,
      data: booking,
    });
  } catch (error) {
    console.error("Error in handleLabBooking:", error.message);
    res.status(500).json({
      success: false,
      message: "Internal Server Error.",
    });
  }
};

export default handleLabBooking;
