import pool from '../config/dataBase.js'

export default class Level {
    constructor(levelId, userName, score, locked) {
        this.levelId = levelId
        this.userName = userName
        this.score = score
        this.locked = locked
    }

    static async updateLevel(levelid, userName, score) {
        const result = await pool.query('SELECT * FROM levels WHERE levelid=$1 AND username=$2', ([levelid, userName]))
        try {
            if (result.rows.length === 0) {
                const result = await pool.query('INSERT INTO levels (levelid, userName, score, locked) VALUES($1, $2, $3, $4)', ([levelid, userName, score, false]))
                return 'INSERT'
            } else {
                const result = await pool.query('UPDATE levels SET score=$1 WHERE username=$2 AND levelid=$3', ([score, userName, levelid]))
                return 'UPDATE'
            }
        } catch(e) {
            console.log(e)
            return 'ERROR'
        }
    }
    static async insertLevelInfo(user) {
        console.log(user)
        let levels = []
        for (let i = 1; i <= 8; i++) {
            const result = await pool.query('SELECT * FROM levels WHERE username=$1 AND levelid=$2', ([user.username, i]))
            console.log(result.rows)
            if (result.rows.length != 0) {
                const score = "★".repeat(result.rows[0].score).padEnd(3, '☆')
                levels.push({ levelid: i, score: score, locked: false})
            } else {
                if (i === 1) {
                    levels.push({ levelid: i, score: 0, locked: false})
                } else {
                    levels.push({ levelid: i, score: 0, locked: true})
                }
                
            }
        }
        user.levels = levels
        return user
    }
    static async unlockLevel(levelid, username) {
        try {
            await pool.query('INSERT INTO levels (levelid, username, score, locked) VALUES ($1, $2, $3, false)', ([levelid, username, 0]))
            return "UPDATE"
        } catch(e) {
            console.log(e) 
            return "ERROR"
        }
    }
}
