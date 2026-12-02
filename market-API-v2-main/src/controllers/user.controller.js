import { User } from '../models/index.js';

export async function getAllUsers(req, res) {
	const users = await User.findAll({
		attributes: { exclude: ['password'] },
	});

	return res.status(200).json({
		message: 'Usuarios obtenidos exitosamente',
		data: users,
	});
}

export async function getUserById(req, res) {
	const id = parseUserId(req.params.id, res);
	if (id === null) return;

	const user = await User.findByPk(id, { attributes: { exclude: ['password'] } });
	if (!user) {
		return res.status(404).json({ message: 'Usuario no encontrado.' });
	}

	return res.status(200).json({ data: user });
}

export async function updateUser(req, res) {
	const id = parseUserId(req.params.id, res);
	if (id === null) return;

	const user = await User.findByPk(id);
	if (!user) {
		return res.status(404).json({ message: 'Usuario no encontrado.' });
	}

	const allowedFields = [
		'name',
		'fullname',
		'email',
		'phoneNumber',
		'password',
		'address',
		'isActive',
		'gender',
	];
	const updates = {};
	for (const field of allowedFields) {
		if (Object.hasOwn(req.body ?? {}, field)) {
			updates[field === 'name' ? 'fullname' : field] = req.body[field];
		}
	}

	if (Object.keys(updates).length === 0) {
		return res.status(400).json({ message: 'Debe proporcionar al menos un campo para actualizar.' });
	}

	await user.update(updates);

	const userData = user.get({ plain: true });
	delete userData.password;
	delete userData.roleid;
	return res.status(200).json({
		message: 'Usuario actualizado exitosamente',
		data: userData,
	});
}

export async function deleteUser(req, res) {
	const id = parseUserId(req.params.id, res);
	if (id === null) return;

	const user = await User.findByPk(id);
	if (!user) {
		return res.status(404).json({ message: 'Usuario no encontrado.' });
	}

	await user.destroy();

	return res.status(200).json({ message: 'Usuario eliminado exitosamente.' });
}

function parseUserId(value, res) {
	const id = Number(value);
	if (!Number.isInteger(id) || id <= 0) {
		res.status(400).json({ message: 'El id debe ser un entero positivo.' });
		return null;
	}
	return id;
}