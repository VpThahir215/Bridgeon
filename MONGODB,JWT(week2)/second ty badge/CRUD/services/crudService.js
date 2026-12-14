
import Crud from "../models/crudModel.js";

export const getDataService=async()=>{
     const user=await Crud.find()
     return user
}
export const createDateService=async(name,place)=>{
    const user=await Crud.create({name,place})
    return user
}