import User from "../models/User.js";
import bcrypt from "bcryptjs";

// Register user
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    res.json(newUser);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};
