const User = require("../models/User");

const signupUser = async (req, res) => {
  console.log("Signup Request:", req.body);

  try {
    const { fullName, email, password, confirmPassword } = req.body;

   

    const newUser = new User({
      fullName,
      email,
      password,
    });

    const savedUser = await newUser.save();

    res.status(200).json({
      message: "User registered successfully",
      user: savedUser,
    });

  } catch (error) {
    console.log(error);

    res.status(400).json({
      message: "User not registered",
      error:error.message
    });
  }
};

module.exports = {
  signupUser,
};