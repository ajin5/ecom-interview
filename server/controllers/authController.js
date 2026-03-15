import User from "../models/user.js"

import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"



export const SignUp = async(req, res)=>{
    try{
        const {name,email,password} = req.body
    if(!name ||!email ||!password){
        return res.status(400).json({message: "Please fill required fields"})
    }
    const existingUser = await User.findOne({email})
    if(existingUser){
        return res.status(400).json({message:"user already exist"})
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    await User.create({
        name,email,password: hashedPassword
     })

   
    res.status(201).json({message:"user created successfully"})

    }catch(error){
        res.status(500).json({message:error.message})

    }
    
}

export const Login = async(req, res)=>{
    try{
        const {email, password } = req.body
        if(!email || !password){
            return res.status(400).json({message:"Fill required fields"})
        }
        const user = await User.findOne({email})
        if(!user){
            return res.status(400).json({message:"invalid email"})
        }

        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch){
            return res.status(400).json({message:"invalid password"})
        }

        const token = jwt.sign({
            id: user._id
        }, process.env.JWT_SECRET,{expiresIn:"4d"})
        res.status(200).json({message:"Login Successful",token,userId:user._id})

    }catch(error){
        res.status(500).json({message:error.message})

    }

}