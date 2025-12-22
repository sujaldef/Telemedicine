import Inventory from "../../models/inventory.model.js";
import Pharmacy from "../../models/pharmacy.model.js";

const addMedicineInInventory = async (req, res) => {
  try {
    //const pharmacyId = req.user.id; // Pharmacy adding the medicine
    const pharmacyId = '68fcf18277ef688cffc90c9f';
    const { medicineName, quantity, price, expiryDate } = req.body;

    
    if (!medicineName || !quantity || !price || !expiryDate) {
      return res.status(400).json({
        success: false,
        message: "All fields are required (medicineName, quantity, price, expiryDate).",
      });
    }

   
    const pharmacy = await Pharmacy.findById(pharmacyId);

    if (!pharmacy) {
      return res.status(404).json({
        success: false,
        message: "Pharmacy not found.",
      });
    }

    // Check pharmacy verification
    if (!pharmacy.verified) {
      return res.status(403).json({
        success: false,
        message: "You are not verified. Only verified pharmacies can add medicines.",
      });
    }

    // Create or update existing stock
    //agar apne ko multiple medicine ko saath me add krna hi to yha pr change krna padega thoda logic ko 
    let existingMedicine = await Inventory.findOne({ pharmacyId, medicineName });

    if (existingMedicine) {
      // If already exists, update stock
      existingMedicine.quantity += quantity;
      existingMedicine.price = price; // Optional: Update latest price
      existingMedicine.expiryDate = expiryDate;
      await existingMedicine.save();
    } else {
      // Otherwise create a new inventory record
      await Inventory.create({
        pharmacyId,
        medicineName,
        quantity,
        price,
        expiryDate,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Medicine successfully added/updated in inventory.",
    });
  } catch (error) {
    console.error("Error in addMedicineInInventory:", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

export default addMedicineInInventory;
