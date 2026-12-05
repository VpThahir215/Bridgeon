import express from 'express'
import { crudUser,createUser,editUser,userDelete } from '../crudController.js/crudController.js'

const CrudRoute=express.Router()
CrudRoute.get('/api',crudUser)
CrudRoute.post('/add',createUser)
CrudRoute.patch('/edit/:id',editUser)
CrudRoute.delete('/delete/:id',userDelete)

export default CrudRoute