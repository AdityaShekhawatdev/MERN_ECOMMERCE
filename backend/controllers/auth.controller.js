import userModel from "../models/user.model.js";
import bcrypt from "bcrypt";

const signUpUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Please fill all the fields",
      });
    }

    const user = await userModel.findOne({email});
    if (user) {
      return res.status(400).json({ message: "User already exist" });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const newUser = await userModel.create({
      name,
      email,
      password: hashPassword,
    });

    return res.status(200).json({
      message: "Account created successfully",
    });
  } catch (error) {
    return res.status(500).json(
      {
        message: "Error in SignUP api",
        error: error.message
      },
    );
  }
};

export { signUpUser };
