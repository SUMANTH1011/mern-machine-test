const express = require("express");
const Task = require("../models/Task");
const auth = require("../middlewears/auth");

const router = express.Router();

router.get("/", auth, async (req, res) => {
  const tasks = await Task.find().populate("assignedTo", "name email");
  res.json(tasks);
});

module.exports = router;
