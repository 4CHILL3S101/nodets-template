import { Router } from 'express';
import  {UserController} from "./user.controller.js"
import { authenticate } from "../../../common/auth/auth.middleware.js";


const controller = new UserController()

const router = Router();

router.post("/users",controller.createAccount)
// NOTE: SAMPLE AUTHENTICATED ROUTE 
//router.get("/users",authenticate(["user"]),controller.createAccount)

export default router