import { Router } from "express";
import { getUser, login, logout, registerUser, registerUsers} from "../controllers/user.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";


const router = Router() 

router.post('/registerUsers',registerUsers)
router.post('/registerUser', registerUser) 
router.post('/login', login)
router.post('/logout', verifyJWT, logout)
router.get('/me', verifyJWT, getUser)

export default router