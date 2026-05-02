import v1Routes from "./v1/user.routes.js";

import { Router } from "express";

const router = Router();


router.use("/v1/users", v1Routes);


export default router;