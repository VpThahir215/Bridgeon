import mongoose from "mongoose";
import User from "../crudModel.js/crudModel.js";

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