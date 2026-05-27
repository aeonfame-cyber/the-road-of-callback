import express from "express"
import * as levelControllers from "../controllers/levelControllers.js"

const levelRoutes = express.Router()
const jsonParser = express.json()

levelRoutes.get('/level:levelId', levelControllers.levelView)
levelRoutes.post('/API/updateLevel', jsonParser, levelControllers.updateLevel)
export default levelRoutes