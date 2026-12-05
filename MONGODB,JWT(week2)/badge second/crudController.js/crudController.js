import User from "../crudModel.js/crudModel.js"
import { getUser,postUser,updateUser,deleteUser,registerService  } from "../crudService.js/crudService.js"
import bcrypt from 'bcrypt'

export const crudUser=async(req,res)=>{
    try{
        const user=await getUser()
        res.json({
            success:true,
            message:user
        })
    }
    catch(error){
        console.log(error.message);
        
    }
}
export const createUser=async (req,res)=>{
    const {name,place}=req.body
    try{
        const user=await postUser(name,place)
        res.json({
            success:true,
            message:'Create new user',
            data:user
        })
    }
    catch(error){
        console.log(error.message);
        res.json({
            success:false,
            message:'user not created',
            
        })
        
    }
}
export const editUser=async (req,res)=>{
    const id=req.params.id
    const data=req.body
   try{
       const result= await updateUser(id,data)
       res.json({
        success:true,
        message:"updated your dataaa",
        data:result
       
       })
   }catch(error){
    console.log("errrrrrrooorrr",error.message);
    res.json({
        succes:false,
        message:error.message
    })
    
   }
    
}
export const userDelete=async(req,res)=>{
    const id=req.params.id
    try{
        const result=await deleteUser(id)
        res.json({
            succes:true,
            message:"successfully deleted your data"
        })
    }
    catch(error){
          console.log(error.message)
        res.json({

            success:false,
            message:error.message,
          
        })
    }
}
export const registerController=async (req,res)=>{
    const {name,email,password}=req.body
    const hashPassword=await bcrypt.hash(password,10)
    console.log("HashedPassword",hashPassword)  
   try{
        const user= await registerService(name,email,hashPassword)
        res.json({
            succes:true,
            message:"Your login success",
            data:user
        })
   }
   catch(error){
      console.log(error.message)
         if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email already exists"
            })
        }
      res.json({
        succes:false,
        message:error.message
      })
   }
}