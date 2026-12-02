import jwt from 'jsonwebtoken';
import { User } from '../models/index.js';

export async function register(req, res) {
	const { name, fullname, email, password, phoneNumber, address, gender } = req.body ?? {};
	const userName = name ?? fullname;

	if (!userName || !email || !password) {
		return res.status(400).json({ message: 'name, email y password son obligatorios.' });
	}

	const user = await User.create({
		fullname: userName,
		email,
		password,
		phoneNumber,
		address,
		gender,
		role: 'user',
	});

	return res.status(201).json({
		message: 'Usuario registrado exitosamente.',
		data: { user: publicUser(user) },
	});
}

export async function login(req, res) {
	const { email, password } = req.body ?? {};

	if (!email || !password) {
		return res.status(400).json({ message: 'email y password son obligatorios.' });
	}

	const user = await User.findOne({ where: { email } });
	if (!user || !(await user.comparePassword(password))) {
		return res.status(401).json({ message: 'Credenciales inválidas.' });
	}

	const secret = process.env.JWT_SECRET;
	if (!secret) {
		return res.status(500).json({ message: 'El servicio de autenticación no está configurado.' });
	}

	const userData = publicUser(user);
	const token = jwt.sign(userData, secret, { expiresIn: '1h' });

	return res.status(200).json({
		message: 'Inicio de sesión exitoso.',
		data: { user: userData, token },
	});
}

function publicUser(user) {
	const {
		password,
		roleid,
		...userData
	} = user.get({ plain: true });
	return userData;
}