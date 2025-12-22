import express from "express"
import addPatientFamilyController from "../controllers/patient/addFamily.controller.js";
import bookAppointmentController from "../controllers/patient/bookAppointment.controller.js";
import getAvailableDoctors from "../controllers/patient/availableDoctors.controller.js";
import { verifyToken } from "../middlewares/verifyToken.js";
import patientHistory from "../controllers/Patient/patientHistory.controller.js";
import orderMedicine from "../controllers/Patient/orderMedicine.controller.js";



const patientRouter=express.Router();

//jo login hi whi iss routes pr ja skte hi 

patientRouter.post('/add_family_member',addPatientFamilyController) //add the verify token middleware

//find the available doctor
patientRouter.get('/get_available_doctor',getAvailableDoctors)

//appoint book  kr rha hi doctor se->verfiy Token lagna hi abhi testing ke nhi lagya hi patinet id ko manual set kiya hi 
patientRouter.post('/book_appointment',bookAppointmentController);//add the verify token middle ware





//history controller
patientRouter.get('/patinet_history',patientHistory);//add the verify token middleware

//order medicine->only jo verify pharamacy hi admin ke through whi se patient medicine keo order kr skta hi 
patientRouter.post('/order_medicine',orderMedicine)
export default patientRouter;