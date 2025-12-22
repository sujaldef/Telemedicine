import Symptoms from "../../models/symptoms.model.js";
import Appointment from "../../models/appointment.model.js";
import Prescription from "../../models/prescription.model.js";
import labBooking from "../../models/labBooking.model.js";

const patientHistory = async (req, res) => {
  try {
    //   const patientId = req.user.id;
    const patientId = "68ebd70245e414e6ee084194";
    // Ab hume patient ki poori medical history dikhani hai — jisme uske symptoms, appointments, aur prescriptions sab include honge.
    // Ye teeno models (Symptoms, Appointment, Prescription) me patientId save hai,
    // isliye hum patientId ke through in sab records ko easily fetch karke ek combined history bana sakte hain.

    //->jo jo store krna wo wo ukso apne populate ke ander likhe dege like iss trf          .populate("doctorId", "name specialization")

    const history = await Promise.all([
      Symptoms.find({ patientId }),
      Appointment.find({ patientId }),
      Prescription.find({ patientId }),
      labBooking.find({ patientId, status: "completed" }), //lab booking ka bhi model nhi bana hi
    ]);

    return res.status(200).json({
      success: true,
      history,
    });
  } catch (error) {
    console.error("Error fetching patient history:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while fetching patient history",
    });
  }
};

export default patientHistory;
