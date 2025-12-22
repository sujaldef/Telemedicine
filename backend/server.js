import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import loginRouter from "./routes/login.route.js";
import cookieParser from "cookie-parser";
import patientRouter from "./routes/patient.routes.js";
import doctorRouter from "./routes/doctor.route.js";
import pharmacyRouter from "./routes/pharmacy.route.js";
import labRouter from "./routes/lab.route.js";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(cookieParser());


// Routes
app.use('/',loginRouter)
app.use('/patient',patientRouter)
app.use('/doctor',doctorRouter)
app.use('/pharmacy',pharmacyRouter)
app.use('/lab',labRouter)
//Database connection :- first check the database is connected or not 
await connectDB();

// Start server
app.listen(PORT, () => {
  console.log(`Server running on these PORT ${PORT}  `);
});
