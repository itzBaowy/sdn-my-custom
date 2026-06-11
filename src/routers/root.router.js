import express from 'express';
import authRouter from './auth.router.js';
import indexRouter from './index.js';
const rootRouter = express.Router()

rootRouter.use("/auth", authRouter)

export default rootRouter;