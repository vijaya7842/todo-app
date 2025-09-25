const jwt = require('jsonwebtoken');
require('dotenv').config();

const verifyjwt = (req, res, next) => {
    const authheader = req.headers.authorization; // expecting "Bearer TOKEN"
    if (!authheader || !authheader.startsWith('Bearer ')) {
        return res.status(401).json({ success: false, msg: 'Access denied. No token provided.' });
    }

    const token = authheader.split(' ')[1]; // get token after "Bearer "
    try {
        const decoded = jwt.verify(token, process.env.JWT_secret);

        // Attach only user id for consistency
        req.user = { id: decoded.id };
        next();
    } catch (err) {
        return res.status(403).json({ success: false, msg: 'Invalid token', err });
    }
};

module.exports = verifyjwt;
