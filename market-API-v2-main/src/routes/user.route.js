import { Router } from 'express';
import {
	deleteUser,
	getAllUsers,
	getUserById,
	updateUser,
} from '../controllers/user.controller.js';
import authenticateToken from '../middlewares/auth.middleware.js';

const userRouter = Router();

userRouter.use(authenticateToken);
userRouter.get('/', getAllUsers);
userRouter.get('/:id', getUserById);
userRouter.put('/:id', updateUser);
userRouter.delete('/:id', deleteUser);

export default userRouter;