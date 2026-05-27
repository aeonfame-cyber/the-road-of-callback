import pool from '../config/dataBase.js'

export default class User {
    constructor(id, username, password) {
        this.id = id
        this.username = username 
        this.password = password
        this.levels = 1

        pool.query('INSERT INTO users (id, username, password, levels) VALUES($1, $2, $3, $4)', ([this.id, this.username, this.password, this.levels]))
        console.log('ЗАрегаг')
    }

    static async newUser(username, password) {
        const result = await pool.query('SELECT * FROM users WHERE username=$1', ([username]))
        console.log(result.rows.length)
        if (result.rows.length == 0) {
            const result = await pool.query('SELECT MAX(id) as maxid FROM users') 
            const id = result.rows[0].maxid + 1 
            return new User(id, username, password)
        } else {
            return 'User with username is almost register'
        }

    }

    static async login(username, password) {
        const result = await pool.query('SELECT * FROM users WHERE username = $1', [username])
        console.log(result.rows[0])
        if (result.rows[0]) {
            if (result.rows[0].password == password) {
                return result.rows[0]
            } else {
                return null
            }
        } else {
            return null
        }
    }
    static async allUsers() {
        const result = await pool.query('SELECT * FROM users')
        return result.rows
    }
}