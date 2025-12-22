import Appointment from "../../models/appointment.model.js";
import Prescription from "../../models/prescription.model.js";

const createPrescription = async (req, res) => {
  try {
    //  const doctorId = req.user.id;
    const doctorId = "68fba5166eba40b996b38682";
    //Appointment ID is liye lete hain kyunki wo batata hai ki ye prescription kis consultation (appointment) se related hai.
    //Usse doctor-patient-prescription sab ek flow me link ho jate hain (history ke liye bhi).
    const { appointmentId, diagnosis, medicines, advice, test_recommend } =
      req.body;

    const appointment = await Appointment.findById(appointmentId);
    if (!appointment)
      return res
        .status(404)
        .json({ success: false, message: "Appointment not found" });

    // Create prescription
    const prescription = await Prescription.create({
      appointmentId,
      doctorId,
      patientId: appointment.patientId, //Patient ID is liye lete hain taaki pata rahe ye prescription kis patient ke liye likha gaya hai.
      //Isse future me jab patient apna history dekhe, to uske saare prescriptions easily fetch ho saken.
      test_recommend,
      diagnosis,

      medicines,
      advice,
    });

    //Ab appointment ke status ko complete mark kr do
    appointment.status = "completed";
    await appointment.save();

    return res.status(201).json({
      success: true,
      message: "Prescription created successfully",
      prescription,
    });
  } catch (error) {
    console.error("Error creating prescription:", error.message);
    return res.status(500).json({ success: false, message: error.message });
  }
};

export default createPrescription;
