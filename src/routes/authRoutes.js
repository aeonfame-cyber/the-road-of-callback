import express from 'express'
import * as authControllers from '../controllers/authControllers.js'

const authRouter = express.Router() 
const jsonParser = express.json()

authRouter.get('/', authControllers.authPage)
authRouter.post('/API/login', jsonParser, authControllers.login)
authRouter.post('/API/register', jsonParser, authControllers.register)
authRouter.get('/API/allUsers/', authControllers.allUsers)

export default authRouter