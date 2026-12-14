import mongoose from "mongoose";
import 'dotenv/config'
const connectDb=async()=>{
    await mongoose.connect(process.env.MONGODB_SECRET)
    console.log("MongoDb connected...")
    console.log("MongoDb connection",mongoose.connection.readyState)
}
export default connectDb