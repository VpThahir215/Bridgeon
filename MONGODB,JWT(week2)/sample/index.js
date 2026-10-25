import express from 'express'
import 'dotenv/config'
import connectDb from './config/db.js'
import route from './sample/routes/userRoute.js'


const app=express()
const PORT=process.env.PORT || 4001
console.log(PORT)
app.use(express.json())
app.use(express.static("public"))
app.use('/user',route)

app.get('/',(req,res)=>{
    res.json({
        message:"heyy"
    })
   
   
    
})

const startServer=async ()=>{
    try{
        await connectDb()
        app.listen(PORT,()=>{
            console.log('running.....');
            
        })
    }
    catch(error){
          console.error('MongoDB connection failed:', error.message);
    process.exit(1);
        
    }
}
startServer()