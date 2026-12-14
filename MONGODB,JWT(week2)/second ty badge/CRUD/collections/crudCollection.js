import { getDataService,createDateService } from "../services/crudService.js"

export  const getDataCollection=async (req,res)=>{
    const data=getDataService()
    res.status(200).json({
        success:true,
        message:"Your reques successfull",
        data:data
    })
}
export const addDateCollection=async(req,res)=>{
    const {name,place}=req.body
    const data=await createDateService(name,place)
    console.log(data)
    res.status(201).json({
        success:true,
        message:"Successfully created your data",
         data:data
    })
}
