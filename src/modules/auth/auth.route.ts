import { Router } from 'express';
import { AuthController } from './auth.controller';
import validateData from '../../middlewares/validateData';
import { loginSchema } from './auth.validation';

const router = Router();

router.post('/login', validateData(loginSchema), AuthController.login);

export const AuthRouter = router;
