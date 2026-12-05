import  Express from 'express'
import { crearCanal, searchCanal, searchCanalWithLink } from '../controllers/canal.controller.js'
import upload from '../config/multercanal.js'

const router = Express.Router()

router.post("/crear-canal", upload.single("imagen"), crearCanal)
router.get("/search-canal", searchCanal)
router.get("/search-canal-link", searchCanalWithLink)

export default router