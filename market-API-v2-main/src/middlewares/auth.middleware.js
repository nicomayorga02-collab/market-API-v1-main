import jwt from 'jsonwebtoken';

export default function authenticateToken(req, res, next) {
	const authorization = req.get('authorization');
	const [scheme, token] = authorization?.split(' ') ?? [];

	if (scheme !== 'Bearer' || !token) {
		return res.status(401).json({ message: 'Se requiere un token Bearer válido.' });
	}

	const secret = process.env.JWT_SECRET;
	if (!secret) {
		return res.status(500).json({ message: 'El servicio de autenticación no está configurado.' });
	}

	try {
		req.user = jwt.verify(token, secret);
		return next();
	} catch (error) {
		if (error instanceof jwt.JsonWebTokenError || error instanceof jwt.TokenExpiredError) {
			return res.status(401).json({ message: 'El token es inválido o ha expirado.' });
		}
		return next(error);
	}
}
