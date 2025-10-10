const express = require("express");
const requestRouter = express.Router();
const { userAuth } = require("../../middlewares/auth");

requestRouter.post("/sendConnectionRequest", userAuth, (req, res) => {
  const user = req.user;
  res.send(`${user.name} sent request`);
});

module.exports = requestRouter;
