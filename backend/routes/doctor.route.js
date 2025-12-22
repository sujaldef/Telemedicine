import express from "express"
import createPrescription from "../controllers/Doctor/createPrescription.controller.js";


const doctorRouter=express.Router();


//yha pr middle ware lagna hi 
//ek to role authorize ke liye agar doctor hi to iss route ko acces kr paye
//aur ek to doctor ke id ke liye through jwt token means verfiy token middle ware 
//abhi isliye nhi lage rhe kyuki wo starting se doctor ko login krna padega then then uss token ko apne cookies me set krna hoga isliye 
//kkyiki apne pass twilo ke token khtn ho gye hi isliye baar baar login nhi kr rhe hi 

doctorRouter.post('/create_prescription',createPrescription);


export default doctorRouter;