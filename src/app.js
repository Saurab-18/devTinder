const express = require("express");
const connectDb = require("./config/database");
const User = require("./models/userSchema");
const app = express();

app.use(express.json());

app.post("/signUp", async (req, res) => {
  let user = new User(req.body);
  try {
    await user.save();
    res.status(200).send("User added sucessfully");
  } catch (err) {
    res.status(400).send(err.message);
  }
});

app.get("/getUser", async (req, res) => {
  const userEmail = req.body.emailId;
  try {
    const user = await User.findOne({ emailId: userEmail });
    if (!user) {
      res.status(404).send("User not found");
    } else {
      res.status(200).json({ message: "User found successfully", user });
    }
  } catch (error) {
    res.status(400).send("Something went wrong");
  }
});

app.get("/getAllUsers", async (req, res) => {
  try {
    const users = await User.find({});
    res.status(200).send({ message: "Users found successfully", users });
  } catch (error) {
    res.status(400).send("Something went wrong");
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
