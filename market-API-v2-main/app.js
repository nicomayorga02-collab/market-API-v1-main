import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import authRouter from './src/routes/auth.route.js';
import userRouter from './src/routes/user.route.js';

const app = express();
const port = process.env.APP_PORT || 3000;

app.use(cors({ origin: '*' }));
app.use(morgan('dev'));
app.use(express.json());

app.get('/test', (req, res) => {
	res.status(200).json({ message: 'API funcionando' });
});

app.use('/auth', authRouter);
app.use('/users', userRouter);

app.use((req, res) => {
	res.status(404).json({ message: `Ruta no encontrada: ${req.method} ${req.originalUrl}` });
});

app.use((error, req, res, next) => {
	console.error(error);

	if (res.headersSent) {
		return next(error);
	}

	if (error.name === 'SequelizeUniqueConstraintError') {
		return res.status(409).json({ message: 'El email ya está registrado.' });
	}

	if (error.name === 'SequelizeValidationError' || error.name === 'SequelizeForeignKeyConstraintError') {
		return res.status(400).json({ message: 'Los datos enviados no son válidos.' });
	}

	return res.status(500).json({ message: 'Error interno del servidor.' });
});

app.listen(port, '0.0.0.0', () => {
	console.log(`API escuchando en http://0.0.0.0:${port}`);
});
