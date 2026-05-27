import express from 'express'
import expressHbs from 'express-handlebars'
import homeRouter from './src/routes/homeRoutes.js'
import authRouter from './src/routes/authRoutes.js'
import levelRouter from './src/Routes/levelRoutes.js'
import hbs from "hbs"
import cookieParser from 'cookie-parser';


const __dirname = import.meta.dirname

const app = express();
app.engine('hbs', expressHbs.engine({
    extname: 'hbs'
}))
app.use(cookieParser());
app.use(express.static(__dirname + '/src/views/static'))
app.set("view engine", 'hbs') 
app.set('views', __dirname + '/src/views')
app.use('/', homeRouter)
app.use('/auth/' , authRouter)
app.use('/levels/', levelRouter)
app.listen(3000, () => {
    console.log('http://localhost:3000')    
})

