import mongoose from "mongoose";
const Auth=new mongoose.Schema(
    {
        name:{
            type:String,
            require:true,
            trim:true

        },
        email:{
            type:String,
            require:[true,"Email is required"],
            unique:true,
            lowercase:true
        },
        password:{
            type:String,
            requeire:[true,"Password is required"],
            minlength:[6,"The password must be six letter"]
        }
    },
    {
        timestamps:true
    }
)

const authUser=mongoose.model("authUser",Auth)
export default authUser