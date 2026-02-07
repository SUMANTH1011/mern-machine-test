const express=require('express');
const Agent = require("../models/Agent");
const bcrypt = require("bcryptjs");
const auth = require("../middlewears/auth");

const router = express.Router();

router.post('/add',async(req,res)=>{
    const {name,email,mobile,password} = req.body;

    const hashed=await bcrypt.hash(password,10);
    const agent = new Agent({
        name,
        email,
        mobile,
        password:hashed
    });
    await agent.save();
    res.status(201).json(agent);
})
module.exports = router;