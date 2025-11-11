import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js"

const router=express.Router()
router.post("/signup",async(req,res)=>{
    const {name,email,password}=req.body;
    const exists=await User.findOne({email});
    if (exists) return res.json({ msg: "Email already used" });
    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: hashed });
    await user.save();
    res.json({ msg: "User created" });
});

router.post("/login",async(req,res)=>{
    const {email,password}=req.body;
    const user=await User.findOne({email});
    if(!user){
        return res.json({msg:"User not found"});
    }
    const match=await bcrypt.compare(password,user.password);
    if(!match){
        return res.json({msg:"Incorrect Password"});
    }
    const token=jwt.sign(
        {id:user._id,name:user.name},
        process.env.JWT_SECRET
    );
    res.json({ token, name: user.name });
});
export default router;
