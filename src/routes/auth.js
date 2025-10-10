const express = require("express");
const authRouter = express.Router();
const User = require("../models/userSchema");
const bcrypt = require("bcrypt");
const validator = require("validator");

authRouter.post("/signUp", async (req, res) => {
  const { password, firstName, lastName, emailId } = req.body;

  const hashedPaswword = await bcrypt.hash(password, 10);

  let user = new User({
    firstName,
    lastName,
    password: hashedPaswword,
    emailId,
  });
  try {
    await user.save();
    res.status(200).send("User added sucessfully");
  } catch (err) {
    res.status(400).send(err.message);
  }
});

authRouter.get("/signIn", async (req, res) => {
  try {
    const { emailId, password } = req.body;
    if (!validator.isEmail(emailId)) {
      throw new Error("Invalid Credentials");
    }

    const user = await User.findOne({ emailId: emailId });
    if (!user) {
      throw new Error("User Not Found");
    }

    const isPasswordValid = await user.validatePassword(password);
    if (isPasswordValid) {
      const token = await user.getJWT();
      res.cookie("token", token);
      res.send("Logged in successfully");
    } else {
      throw new Error("Password is invalid");
    }
  } catch (error) {
    res.status(400).send("ERROR:" + error.message);
  }
});

authRouter.post("/logout", (req, res) => {
  res
    .cookie("tokken", null, {
      expires: new Date(Date.now()),
    })
    .status(200)
    .send("User logged out successfully");
});

module.exports = authRouter;
