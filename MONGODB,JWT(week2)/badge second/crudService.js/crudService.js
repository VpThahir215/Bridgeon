import mongoose from "mongoose";
import User from "../crudModel.js/crudModel.js";
import 'dotenv/config'
import authUser from "../crudModel.js/auth.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
export const getUser=async ()=>{
    const user=await User.find()
    return user
}
export const postUser=async(name,place)=>{
   
    const user=await User.create({name:name,place:place})
    return user
}
export const updateUser=async(id,data)=>{
    console.log("iddd",id,"dataaaaaaa",data);
    
    const user=await User.findByIdAndUpdate(id,data,{new:true,runValidators:true})
    return user
}
export const deleteUser=async (id)=>{
    const user =await User.findByIdAndDelete(id)
    return user

}
export const registerService=async (name,email,password)=>{
    
     const user=await authUser.create({name:name,email:email,password:password})
     return user
}
export const loginService=async (email,password)=>{
    console.log(email)
    console.log(password)
    const user=await authUser.findOne({email})
    console.log("userrrr",user)
    console.log("Password",user.password)
    if(!user){
        throw new Error("User not found")
    }
      if(!user.password){
        throw new Error("User password is missing")
    }

    const isCompare= await bcrypt.compare(password,user.password)
    if(!isCompare){
        throw new Error ("invalid user or password")
    }
    const payLoad={
        id:user._id
    }
    const accessToken= jwt.sign(
        payLoad,
        process.env.ACCESS_TOKEN,
        {
            expiresIn:'1m'
        }
    )
    return {user,accessToken}
}