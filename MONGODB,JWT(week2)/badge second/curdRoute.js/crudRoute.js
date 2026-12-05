import express from 'express'
import { crudUser,createUser,editUser,userDelete,registerController } from '../crudController.js/crudController.js'

const CrudRoute=express.Router()
CrudRoute.get('/api',crudUser)
CrudRoute.post('/add',createUser)
CrudRoute.patch('/edit/:id',editUser)
CrudRoute.delete('/delete/:id',userDelete)
CrudRoute.post('/register',registerController)

export default CrudRoute