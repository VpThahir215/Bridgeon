import mongoose  from "mongoose";
const crudSchema=new mongoose.Schema(
    {
        name:{
            type:String,
            require:true,
            trim:true
        },
        place:{
             type:String,
            require:true,
            trim:true
        }
    },
    {
        timestamps:true
    }
)

const Crud=mongoose.model("Crud",crudSchema)
export default Crud