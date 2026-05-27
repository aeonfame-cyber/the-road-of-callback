import express from 'express'
import * as homeControllers from '../controllers/homeControllers.js'
const homeRouter = express.Router()

homeRouter.use(homeControllers.authMiddlewaire)
homeRouter.get('/', homeControllers.homePage)
export default homeRouter
