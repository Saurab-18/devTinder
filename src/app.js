const express = require("express");
const connectDb = require("./config/database");
const User = require("./models/userSchema");
const app = express();

app.post("/signUp", async (req, res) => {
  const userInfo = {
    firstName: "Virat",
    lastName: "Kohli",
    age: 37,
    emailId: "viratKohli18@gmail.com",
    gender: "Male",
  };

  try {
    let user = new User(userInfo);
    await user.save();
    res.status(200).send("User added sucessfully");
  } catch (err) {
    res.status(400).send(err.message);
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
