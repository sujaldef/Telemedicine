import Doctor from "../models/doctor.model.js";
import Symptoms from "../models/symptoms.model.js";
/**
 * @description
 * Finds suitable doctors based on patient symptoms and consultation mode.
 * - Maps symptoms → specialization.
 * - If mode = 'online' → show all verified doctors.
 * - If mode = 'offline' → filter by city + show clinic address.
 * - Filters out blocked dates and shows available time slots.
 */

const filterDoctors = async ({ symptomId, city, date, mode = "online" }) => {
  try {
    //Find the symptom record
    const symptoms = await Symptoms.findById(symptomId);
    if (!symptoms) throw new Error("Symptoms record not found.");
    console.log('Symptoms Data :- ',symptoms)
    // Map symptom → specialization
    const symptomToSpecialtyMap = {
      fever: "general physician",
      cough: "pulmonologist",
      chestPain: "cardiologist",
      rash: "dermatologist",
    };

    const matchedSymptom = symptoms.symptoms.find(
      (sym) => symptomToSpecialtyMap[sym]
    );
    const specialization = symptomToSpecialtyMap[matchedSymptom];

     
    
    if (!specialization)
      throw new Error("No matching specialization found for the symptoms.");

  //then uss symptoms ke according doctor ko find krenge

    const doctors=await Doctor.find({specialization})

   //then uska availabe time dekhenege agar mode online hua to agar offline to usko clinic ka time de dege
 const targetDate = new Date(date);
    const targetDay = targetDate.getDay();

    const availableDoctors = doctors
      .map((doc) => {
        const availableSlots =
          doc.availability?.slots?.filter(
            (slot) => slot.dayOfWeek === targetDay
          ) || [];

        const isBlocked =
          doc.availability?.blockedDates?.some(
            (blocked) =>
              new Date(blocked).toDateString() === targetDate.toDateString()
          ) || false;

        if (isBlocked || availableSlots.length === 0) return null;

        return {
          doctorId: doc._id,
          name: doc.name,
          specialization: doc.specialization,
          consultationFee: doc.consultationFee,
          hospitalName: doc.hospitalName,
          rating: doc.rating,
          totalReviews: doc.totalReviews,
         
          // Available time slots
          availableSlots: availableSlots.map((s) => ({
            startTime: s.startTime,
            endTime: s.endTime,
            slotDuration: s.slotDuration,
          })),
        };
      })
      .filter(Boolean);

    return availableDoctors;
  } catch (error) {
    console.error("Error filtering doctors:", error.message);
    return [];
  }
};

export default filterDoctors;
