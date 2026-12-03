import Express from 'express'
import upload from '../config/multervideos.js'
import { crearVideos, traerVideos } from '../controllers/videos.controller.js'

const router = Express.Router()

router.post("/crear-videos", upload.single("video-imagen"), crearVideos)
router.get("/allvideos", traerVideos)

export default router;