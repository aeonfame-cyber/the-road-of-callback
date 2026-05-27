import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

const __dirname = import.meta.dirname
dotenv.config({ path: __dirname + '../config/.env'})
import User from '../models/User.js'

export const authPage = (req, res) => {
    res.render('authPage.hbs', { layout: null })
}
export const login = async (req, res) => {
    const { username, password} = req.body
    const user = await User.login(username, password)
    if(!user) {
        res.status(401).json({message: 'Invalid logIn'})
    }
    const token = jwt.sign(
        {
            id: user.id,
            username: user.username,
            levels: user.levels
        },
        process.env.JWT_SECRET, 
        { expiresIn: '7d'} 
    )
    res.cookie('token', token, {
        httpOnly: true,
        sameSite: 'strict'
    })
    return res.json({ success: true });
}

export const register = async (req, res) => {

    const { username, password } = req.body
    await User.newUser(username, password)
    const user = await User.login(username, password)
        const token = jwt.sign(
        {
            id: user.id,
            username: user.username,
            levels: user.levels
        },
        process.env.JWT_SECRET, 
        { expiresIn: '7d'} 
    )
    res.cookie('token', token, {
        httpOnly: true,
        sameSite: 'strict'
    })
    return res.json({ success: true });
}

export const allUsers = async (req, res) => {
    
    res.json(await User.allUsers())
}