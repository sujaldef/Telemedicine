//uploade report ka ek baar smjh lena 


// import LabBooking from "../../models/labBooking.model.js";

// const uploadLabReport = async (req, res) => {
//   try {
//     const labId = req.user.id;
//     const { bookingId } = req.body;
//     const { reportUrl } = req.body; // Or req.file if you’re uploading via multer

//     const booking = await LabBooking.findById(bookingId);

//     if (!booking) {
//       return res.status(404).json({
//         success: false,
//         message: "Booking not found.",
//       });
//     }

//     if (booking.labId.toString() !== labId) {
//       return res.status(403).json({
//         success: false,
//         message: "Unauthorized.",
//       });
//     }

//     booking.reportUrl = reportUrl;
//     booking.status = "completed";
//     await booking.save();

//     return res.status(200).json({
//       success: true,
//       message: "Report uploaded successfully.",
//       data: booking,
//     });
//   } catch (error) {
//     console.error("Error in uploadLabReport:", error.message);
//     res.status(500).json({
//       success: false,
//       message: "Internal Server Error.",
//     });
//   }
// };

// export default uploadLabReport;
