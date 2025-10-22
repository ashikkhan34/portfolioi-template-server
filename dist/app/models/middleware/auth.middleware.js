import jwt from 'jsonwebtoken';
//TOKEN VERIFY
export const auth = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token)
        return res.status(401).json({ message: 'unauthorize' });
    try {
        const decoded = jwt.verify(token, process.env.SECRET_TOKEN);
        req.user = decoded;
        next();
    }
    catch {
        return res.status(401).json({ message: 'Invalid token' });
    }
};
//role base access
export const checkRole = (...roles) => {
    (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json('Forbidden: you have no access');
        }
        next();
    };
};
//# sourceMappingURL=auth.middleware.js.map