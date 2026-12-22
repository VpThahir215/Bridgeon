import mongoose from "mongoose";
const loginSchema=new mongoose.Schema(
    {
       
        email:{
            type:String,
            require:[true,"Email is require"],
            trim:true,
            lowercase:true,

        },
        password:{
            type:String,
            require:[true,"Password is require"],
            trim:true
        }
    },
    {
        timestamps:true
    }
)
const loginUser=mongoose.model("loginUser",loginSchema)
export default loginUser