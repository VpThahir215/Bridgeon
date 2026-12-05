import express from 'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv/config'
import CrudRoute from './curdRoute.js/crudRoute.js'

const app=express()
app.use(express.json())
app.use('/user',CrudRoute)

const connect=async()=>{
    try{
        await mongoose.connect(process.env.MONGODB)
        console.log('mongodb connected');
        

    }catch(error){
        console.log(error);
          throw error
        
     
    }
}
app.get('/api',(req,res)=>{
    res.json({
        massage:'okkk'
    })
})




app.listen(3001,async()=>{
try{

    await connect()
    console.log("MongoDb connection",mongoose.connection.readyState);
    
    console.log('server running....');
}
catch(error){
    console.log("MongoDb connection Faild",error.massage)
    process.exit(1)
   

}

})