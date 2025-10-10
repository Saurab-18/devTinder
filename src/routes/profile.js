const express = require("express");
const profileRouter = express.Router();
const { userAuth } = require("../../middlewares/auth");
const { validateEditFields } = require("../utils/validation");

profileRouter.get("/profile/view", userAuth, async (req, res) => {
  try {
    const user = req.user;
    res.send(user);
  } catch (error) {
    res.status(400).send("ERROR: " + error.message);
  }
});

profileRouter.patch("/profile/edit", userAuth, async (req, res) => {
  try {
    const isValid = validateEditFields(req);
    if (!isValid) {
      throw new Error("Invalid Fields");
    }
    let loggedInUser = req.user;
    Object.keys(req.body).forEach((key) => (loggedInUser[key] = req.body[key]));
    await loggedInUser.save();
    res.send("Data Updated Successfully");
  } catch (error) {
    res.status(400).send("ERROR: " + error.message);
  }
});

profileRouter.patch("/profile/editPassword", userAuth, async (req, res) => {
  try {
    let { password } = req.body;
    if (password.trim() == "") {
      throw new Error("Please enter a valid password");
    }
    const loggedInUser = req.user;
    loggedInUser.password = password;
    await loggedInUser.save();
    res.json({
      message: "Password changed successfully",
      status: 200,
    });
  } catch (error) {
    res.status(400).send("ERROR: " + error.message);
  }
});

module.exports = profileRouter;
