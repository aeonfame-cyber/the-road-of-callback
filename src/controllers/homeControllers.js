import dotenv from "dotenv"
import jwt from 'jsonwebtoken'
import Level from "../models/level.js"
import User from "../models/User.js"

const __dirname = import.meta.dirname
dotenv.config({ path: __dirname + '../config/.env'})

export const homePage = (req, res) => {
    const token = req.cookies.token
    if (token) {
        res.render('homePage.hbs', { user: req.user, layout: null})
    } else res.render('homePage.hbs', { layout: null })
    
}
export const authMiddlewaire = async (req, res, next) => {
    const token = req.cookies.token

    if (!token) {
        return next()
    }
    try {
        const decodet = jwt.verify(token, process.env.JWT_SECRET)
        const user = await Level.insertLevelInfo(decodet)
        req.user = user
        console.log(req.user)
        next();
    } catch(e) {
        console.log(e)
        return res.status(401).json({ message: 'Invalid token' });
    }
}