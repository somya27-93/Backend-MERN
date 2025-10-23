import { User } from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"

export const register=async (req,res)=>{
    try{
         const {fullname,email,password}=req.body;
        if(!fullname || ! email || !password){
            return res.status(400).json({
                sucess:false,message:"All fields are required"
            })
        }
        // finding user if already registerd in or not
        const user=await User.findOne({email});
        if(user){
            return res.status(400).json({
                sucess:false,message:"This email id is already registred"
            })
        }
        //bcypt concept we are using here...
        const hashpassword=await bcrypt.hash(password,10)
        await User.create({
            fullname,
            email,
            password:hashpassword
        });
      
        return res.status(201).json({
            success:true,
            message:"Account created succesfully"
        })

        

    }catch(err){
        console.log(err);
        
       
    }
}
export const login =async(req,res)=>{
    try{
        const {email,password}=req.body;
        console.log(email,password);
        
        if( ! email || !password){
            return res.status(400).json({
                success:false,message:"All fields are required"
            })
        }
        const user=await User.findOne({email});
        // means if (!null)
        if(!user){
            return res.status(400).json({
                success:false,message:"incorrect email or password"
            })
        }
        const ispasswordmatch=await bcrypt.compare(password,user.password)
         if(!ispasswordmatch){
             return res.status(400).json({
                success:false,message:"incorrect email or password"
            })
        }
        const token = jwt.sign({
            userid:user._id} ,process.env.secret_key,{expiresIn:"20h"} )
       
        return res.status(200).cookie("token",token,{
            httponly:true,sameSite:"strict",
            maxAge:7 * 24 * 60 * 60 * 1000 
        }).json({
            success:true,
            message:"Successfully logged in..."
        })
    }
    catch(err){
        console.log(err);
        
    }
}
export const logout =async (req,res)=>{
    try{
        return res.status(200).cookie("token","",{maxAge:0}).json({
            success:true,
            message:"user logout successfully..."
        })
    }
    catch(err){
        console.log(err);
        
    }
}