const jwt = require('jsonwebtoken');

const authenticate = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({ message: 'Access denied,  No token provided' });
    }

    const token = authHeader.split('Bearer ')[1]; // Expecting "Bearer <token>"

    try {
        const decoded = jwt.verify(token, "access_secret_key");
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Invalid token' });
    }
};

module.exports = authenticate;