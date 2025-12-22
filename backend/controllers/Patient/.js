import Inventory from "../../models/inventory.model.js";
import Pharmacy from "../../models/pharmacy.model.js";
import Order from "../../models/order.model.js";
import Patient from "../../models/patient.model.js";

/**
 * @desc    Allows a patient to order medicine (Pickup Only)
 * @route   POST /api/v1/medicine/order
 * @access  Protected (Patient)
 */

const orderMedicineController = async (req, res) => {
  try {
    const patientId = req.user.id;
    const { medicineName, quantity, pharmacyId } = req.body;

    // 🧾 Step 1 — Validate input
    if (!medicineName || !quantity || !pharmacyId) {
      return res.status(400).json({
        success: false,
        message: "medicineName, quantity, and pharmacyId are required.",
      });
    }

    // 🧍 Step 2 — Verify patient existence
    const patient = await Patient.findById(patientId);
    if (!patient) {
      return res.status(404).json({
        success: false,
        message: "Patient not found.",
      });
    }

    // 🏪 Step 3 — Verify pharmacy and its verification status
    const pharmacy = await Pharmacy.findById(pharmacyId);
    if (!pharmacy) {
      return res.status(404).json({
        success: false,
        message: "Pharmacy not found.",
      });
    }

    if (!pharmacy.verified) {
      return res.status(403).json({
        success: false,
        message:
          "This pharmacy is not verified. Medicines can only be purchased from verified pharmacies.",
      });
    }

    // 💊 Step 4 — Check medicine availability in the pharmacy’s inventory
    const inventoryItem = await Inventory.findOne({
      pharmacyId,
      medicineName: { $regex: new RegExp(medicineName, "i") }, // case-insensitive
    });

    if (!inventoryItem || inventoryItem.quantity < quantity) {
      return res.status(404).json({
        success: false,
        message: "Requested medicine is not available in sufficient quantity.",
      });
    }

    // 💵 Step 5 — Calculate total price
    const totalAmount = inventoryItem.price * quantity;

    // 📦 Step 6 — Create the order (pickup only)
    const order = await Order.create({
      patientId,
      pharmacyId,
      medicines: [{ name: medicineName, quantity }],
      totalAmount,
      status: "pending",
      deliveryType: "pickup",
    });

    // 📉 Step 7 — Reduce stock in inventory
    inventoryItem.quantity -= quantity;
    await inventoryItem.save();

    // ✅ Step 8 — Send response to patient
    return res.status(201).json({
      success: true,
      message: "Order placed successfully for pickup.",
      orderDetails: {
        pharmacyName: pharmacy.name,
        pharmacyAddress: pharmacy.address,
        medicine: medicineName,
        quantity,
        totalAmount,
        pickupLocation: pharmacy.location || "Pharmacy Address",
        orderStatus: "pending",
      },
    });
  } catch (error) {
    console.error("Error in orderMedicineController:", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal server error.",
      error: error.message,
    });
  }
};

export default orderMedicineController;
