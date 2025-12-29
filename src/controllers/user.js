import { User } from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"

export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // 1. Check empty fields
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // 2. Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    // 3. Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4. Create user
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword
    });
    const token = jwt.sign(
      { id: newUser._id, email: newUser.email ,role:newUser.role},
      process.env.JWT_SECRET,
      { expiresIn: "20d" }
    );


    res.status(201).json({
      message: "User registered successfully", token,
      user: {                      // ye frontend me data show hoga
        name: newUser.name,
        email: newUser.email,
        role:newUser.role,
      }
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const loginuser = async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) {
      return res.status(404).json({ message: " All fields are required" })

    }
    const user = await User.findOne({ email })
    if (!user) {
      return res.status(404).json({ message: " email not found" })

    }

    const ismatched = await bcrypt.compare(password, user.password)
    if (!ismatched) {
      return res.status(404).json({ message: "invalid password" })

    }

    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET, { expiresIn: "7d" }
    )
    console.log(ismatched)
    res.status(200).json({
      message: "login successfully", token, user: {
        name: user.name, email: user.email,role:user.role
      }
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}