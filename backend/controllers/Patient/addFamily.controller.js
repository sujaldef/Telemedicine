import Family from "../../models/family.model.js";

const addPatientFamilyController = async (req, res) => {
  try {
    const patientId = req.user.id;
    const { name, relation, date_of_birth, gender } = req.body;

    if (!name || !relation || !date_of_birth || !gender) {
      return res.status(400).json({ success: false, message: "All fields required" });
    }

    let family = await Family.findOne({ patientId });

    if (!family) {
      // Create new family document if none exists
      family = await Family.create({
        patientId,
        members: [{ name, relation, date_of_birth, gender }],
      });
    } else {
      // Add new member to existing array
      family.members.push({ name, relation, date_of_birth, gender });
      await family.save();
    }

    res.status(200).json({ success: true, message: "Family member added", data: family });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
export default addPatientFamilyController;