const express = require("express");
const multer = require("multer");
const csv = require("csv-parser");
const fs = require("fs");
const Task = require("../models/Task");
const Agent = require("../models/Agent");

const router = express.Router();

const upload = multer({ 
  dest: "uploads/",
  fileFilter: (req, file, cb) => {
    if (
      file.mimetype === "text/csv" ||
      file.originalname.endsWith(".xlsx")
    ) {
      cb(null, true);
    } else {
      cb(new Error("Only CSV/XLSX allowed"));
    }
  }
});

router.post("/", upload.single("file"), async (req, res) => {
  const agents = await Agent.find().limit(5);

  if (agents.length < 5) {
    return res.status(400).json({
      message: "At least 5 agents required to upload tasks"
    });
  }

  const results = [];

  fs.createReadStream(req.file.path)
    .pipe(csv())
    .on("data", (data) => results.push(data))
    .on("end", async () => {
      let agentIndex = 0;

      for (let item of results) {
        await Task.create({
          firstName: item.FirstName,
          phone: item.Phone,
          notes: item.Notes,
          assignedTo: agents[agentIndex]._id
        });

        agentIndex = (agentIndex + 1) % 5;
      }

      res.json({ msg: "Distributed Successfully" });
    });
});

module.exports = router;  
