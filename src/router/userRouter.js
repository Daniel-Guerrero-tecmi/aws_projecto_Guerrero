const { index, getConn } = require('../../config.js');

const express = require('express');
const userRouter = express.Router();

userRouter.get("/", async (req, res) => {
  console.log("user Roueter is Working")
  res.json("user Roueter is Working");
});

module.exports = userRouter;
