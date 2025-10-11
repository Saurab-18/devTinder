const express = require("express");
const requestRouter = express.Router();
const { userAuth } = require("../../middlewares/auth");
const User = require("../models/userSchema");
const ConnectionRequest = require("../models/connectionRequest");

requestRouter.post(
  "/request/send/:status/:toUserId",
  userAuth,
  async (req, res) => {
    try {
      const fromUserId = req.user._id;
      const toUserId = req.params.toUserId;
      const status = req.params.status;

      const validStatus = ["ignored", "interested"];

      if (!validStatus.includes(status)) {
        throw new Error("Invalid Status");
      }

      const toUser = await User.findById(toUserId);
      if (!toUser) {
        throw new Error("User not found");
      }

      const existingConnectionRequest = await ConnectionRequest.findOne({
        $or: [
          { fromUserId, toUserId },
          { fromUserId: toUserId, toUserId: fromUserId },
        ],
      });
      if (existingConnectionRequest) {
        throw new Error("Connection request Already exsists");
      }
      const connection = new ConnectionRequest({
        fromUserId,
        toUserId,
        status,
      });
      let data = await connection.save();
      res.json({
        message: `Request sent`,
        status: 200,
      });
    } catch (error) {
      res.status(400).send(error.message);
    }
  }
);

requestRouter.post(
  "/request/review/:status/:requestId",
  userAuth,
  async (req, res) => {
    try {
      const { status, requestId } = req.params;
      const loggedInUser = req.user;
      const allowedStatus = ["accepted", "rejected"];
      if (!allowedStatus.includes(status)) {
        throw new Error("Status is invalid");
      }

      const connection = await ConnectionRequest.findOne({
        status: "interested",
        toUserId: loggedInUser._id,
        _id: requestId,
      });

      if (!connection) {
        throw new Error("Connection request is Invalid");
      }

      connection.status = status;

      const data = await connection.save();

      res.json({
        message: `Connection request ${status}`,
        status: 200,
        data,
      });
    } catch (error) {
      res.status(400).send(error.message);
    }
  }
);

module.exports = requestRouter;
