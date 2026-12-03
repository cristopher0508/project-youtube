import Express from 'express'
import { consulta } from '../controllers/consulta.controller.js'

const router = Express.Router()

router.get("/consulta", consulta)

export default router;