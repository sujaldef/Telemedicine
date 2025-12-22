import Lab from "../../models/lab.model.js";
import LabBooking from "../../models/labBooking.model.js";

// jaise get nearby lab controller se apne ko saare labs mil jayenge, jaha price aur tests bhi show honge,
// fir user ek lab choose karega aur uspe click karega to apne yaha uski request send karenge,
// query me us lab ki id daal denge,
// jaise hi wo "Book" pr click karega to usse puchhenge ki "Home pr sample chahiye ya lab visit karoge",
// aur abhi ke liye payment option me sirf cash hi lenge.

const bookLabTest = async (req, res) => {
  try {
    const patientId = req.user.id;
    const { labId } = req.query; // ✅ correct way to get labId from query
    const { testName, date, collectionType } = req.body;

    if (!labId || !testName || !date || !collectionType) {
      return res.status(400).json({
        success: false,
        message: "All fields are required.",
      });
    }

    const bookLab = await LabBooking.create({
      patientId,
      labId,
      testName,
      collectionType,
      date,
    });

    return res.status(200).json({
      success: true,
      message: "Your Lab Booking is Successful",
      data: bookLab,
    });
  } catch (error) {
    console.error("Error in bookLabTest:", error.message);
    res.status(500).json({
      success: false,
      message: "Internal Server Error.",
    });
  }
};

export default bookLabTest;
