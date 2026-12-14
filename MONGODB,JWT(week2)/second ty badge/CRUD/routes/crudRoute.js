import { getDataCollection,addDateCollection } from "../collections/crudCollection.js";
import express from 'express'
export const crudRoute=express()
crudRoute.get('/show',getDataCollection)
crudRoute.post('/add',addDateCollection)