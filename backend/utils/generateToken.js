import jwt from "jsonwebtoken";

const generateToken = (id, role) => {
  try {
    // Synchronously generate JWT token
    const token = jwt.sign(
      { id, role }, // payload
      process.env.JWT_SECRET, // secret
      { expiresIn: "7d" } // expires in 7 days
    );

    return token;
  } catch (error) {
    console.error(" Error generating token:", error.message);
    throw new Error("Token generation failed"); // throw error to be handled in controller
  }
};

export default generateToken;
