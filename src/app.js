const express = require("express");
const bcrypt = require("bcrypt");
const validator = require("validator");
const connectDb = require("./config/database");
const User = require("./models/userSchema");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");
const { userAuth } = require("../middlewares/auth");
const app = express();

app.use(express.json());
app.use(cookieParser());

app.post("/signUp", async (req, res) => {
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

app.get("/signIn", async (req, res) => {
  try {
    const { emailId, password } = req.body;
    if (!validator.isEmail(emailId)) {
      throw new Error("Invalid Credentials");
    }

    const user = await User.findOne({ emailId: emailId });
    if (!user) {
      throw new Error("User Not Found");
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (isPasswordValid) {
      const token = await jwt.sign({ _id: user._id }, "Saurab@18");
      res.cookie("token", token);
      res.send("Logged in successfully");
    } else {
      throw new Error("Password is invalid");
    }
  } catch (error) {
    res.status(400).send("ERROR:" + error.message);
  }
});

app.get("/profile", userAuth, async (req, res) => {
  try {
    const user = req.user;
    res.send(user);
  } catch (error) {
    res.status(400).send("ERROR", error.message);
  }
});

connectDb()
  .then(() => {
    console.log("Databse connected successfully");
    app.listen(1818, () => {
      console.log("Port is running");
    });
  })
  .catch((err) => {
    console.error("Database is not connected");
  });
