import Level from "../models/level.js"

export const levelOne = async (req, res) => {
    res.render('levelOne.hbs', { user: req.user, layout: null })
}
export const levelView = async (req, res) => {
    const levelId = req.params.levelId
    res.render(`level${levelId}.hbs`, { user: req.user, layout: null })
}
export const updateLevel = async (req, res) => {
    const { levelid, userName , score } = req.body
    console.log(req.body)
    const result = await Level.updateLevel(levelid, userName, score)
    if (levelid != 8) {
        try {
            await Level.unlockLevel(levelid + 1, userName)
        } catch(e) {
            console.loe(e)
        }
    }
    if (result != 'ERROR') { 
        console.log(result)
        res.status(201).json({result: result})
    } else {
        console.log(result)
        res.status(401).json({result: result})
    }
}