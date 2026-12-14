import express from 'express'
import connectDb from './config/db.js'
import { crudRoute } from './routes/crudRoute.js'
const app=express()
app.use(express.json())
app.use('/api',crudRoute)
const startServer=async ()=>{
    
    await connectDb()
    app.listen(3001,()=>{
    console.log("Server Start on 3001")
    
})
try{

}catch(error){
    console.log("MongoDb connection faild",error.message)
    process.exit(1)
}
}

startServer()