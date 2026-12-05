import mongoose from "mongoose";

const crudSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    place:{
         type:String,
        required:true,
        trim:true
    }
},
{
    timestamps:true
}
)

const User=mongoose.model("User",crudSchema)
export default User