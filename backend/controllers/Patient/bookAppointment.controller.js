import Appointment from "../../models/appointment.model.js";
import Doctor from "../../models/doctor.model.js";
import Patient from "../../models/patient.model.js";
// import notifyDoctor from "../../utils/notifyDoctor.js";
// import notifyPatient from "../../utils/notifyPatient.js";

const bookAppointmentController = async (req, res) => {
  try {
    //  const patientId = req.user.id;
    const patientId = "69071b1b7beb58dda2291dc7";
    const { doctorId, summaryId, date, time, mode } = req.body;

    //  Step 1: Basic Validation
    if (!doctorId || !date || !time || !mode) {
      return res.status(400).json({
        success: false,
        message: "doctorId, date, time, and mode are required.",
      });
    }

    //  Step 2: Fetch doctor & patient
    const doctor = await Doctor.findById(doctorId);
    const patient = await Patient.findById(patientId);

    if (!doctor || !patient) {
      return res.status(404).json({
        success: false,
        message: "Doctor or patient not found.",
      });
    }

    //  Step 3: Check if doctor is already booked at that date/time
    const existingAppointment = await Appointment.findOne({
      doctorId,
      date,
      time,
    });

    if (existingAppointment) {
      return res.status(409).json({
        success: false,
        message: "This slot is already booked. Please select another time.",
      });
    }

    //  Step 4: Calculate fee (simple for now)
    const totalFee = doctor.consultationFee || 0;

    //  Step 5: Create appointment
    const appointment = await Appointment.create({
      patientId,
      doctorId,
      summaryId, // optional if you are linking symptoms summary
      scheduledDate: date,
      scheduledTime: time,
      mode,
      totalFee,
      status: "pending", // could be 'pending', 'confirmed', etc.
    });

    //  Step 6: Notifications (optional)
    // await notifyDoctor(doctor, patient.name, date, time);
    // await notifyPatient(patient, doctor.name, date, time);

    return res.status(201).json({
      success: true,
      message: "Appointment booked successfully!",
      appointment,
    });
  } catch (error) {
    console.error("Error in Book Appointment Controller:", error.message);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export default bookAppointmentController;
