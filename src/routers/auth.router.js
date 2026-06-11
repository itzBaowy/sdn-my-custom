import express from 'express';
// Lưu ý: Dùng dấu { } để import vì bên controller là named export
import { authController } from '../controllers/auth.controller.js';
const authRouter = express.Router();

authRouter.post('/register', authController.register);
authRouter.post('/login', authController.login);

export default authRouter;