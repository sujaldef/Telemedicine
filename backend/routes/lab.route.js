import express from "express"
import createLab from "../controllers/Lab/createLab.controller.js";
import updateLabTests from "../controllers/Lab/addTheLabTests.controller.js";
import getNearbyLabs from "../controllers/Lab/getNearLab.controller.js";



const labRouter=express.Router();


labRouter.post('/create_lab',createLab);
labRouter.put('/add_lab_tests/:id',updateLabTests)


labRouter.get('/near_labs',getNearbyLabs)



export default labRouter;
