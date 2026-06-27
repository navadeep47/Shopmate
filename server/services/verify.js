const jwt = require('jsonwebtoken');
const { getdb } = require('../config/db');
const verifyEmail = async (req, res) => {
    try {
        const {token} = req.params;
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const db = await getdb();
        await db.collection('users').updateOne(
            {email: decoded.email},
            {$set: {isVerified: true,verifiedAt: new Date()}}
        );
        res.redirect('http://localhost:5173/login?verified=true');
    } catch (error) {
        res.redirect('http://localhost:5173/login?error=Invalid%20or%20Eexpired%20verification%20link');
    }
};
module.exports = {
    verifyEmail
};