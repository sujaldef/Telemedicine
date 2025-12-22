
import express from "express"
import addPharmacy from "../controllers/Pharmacy/createPharmacy.controller.js";
import addMedicineInInventory from "../controllers/Pharmacy/addMedicineInInventory.controller.js";


const pharmacyRouter=express.Router();


//yha pr pharamcy create ho rhi hi 
pharmacyRouter.post('/create_pharmacy',addPharmacy)

// Sirf pharmacy role hi apni medicines add kar sakta hai.
// Add karne ke baad us medicine ko admin ya super admin verify karega.
// Verify hone ke baad hi pharmacy apni medicines bech paayega.
//medicine ko add krenge inventory mtlb kintie medicine hi ye sb
pharmacyRouter.post('/add_medicine_in_inventory',addMedicineInInventory)//add the verify token apne token me se apne ko  pharacmy ki id chiye hogi

export default pharmacyRouter;