import Express from 'express'
import morgan from 'morgan'
import cookieParser from 'cookie-parser'
import bodyParser from "body-parser";
import CanalRouter from './routes/canal.route.js'
import VideoRouter from './routes/video.route.js'
import ConsultaRouter from './routes/consulta.route.js'
import cors from 'cors'

const app = Express()

const corsOptions = {
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    optionsSuccessStatus: 200
}

app.use(cors(corsOptions))
app.use(morgan("dev"))
app.use('/uploads', Express.static('uploads'));
app.use(bodyParser.json())
app.use(Express.urlencoded({extended:true}))
app.use(cookieParser())
app.use('/api/canal/', CanalRouter)
app.use('/api/video/', VideoRouter)
app.use('/api/consulta/', ConsultaRouter)

app.listen(3000, ()=>{
    console.log("Serve on Port 3000")
})

