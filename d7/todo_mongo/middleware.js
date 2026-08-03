const jwt = require('jsonwebtoken')

function authMiddleware(req,res,next) {
    const token = req.header.token;

    const decoded = jwt.verify(token,'goutamraj123');

    if(decoded.userId) {
        req.userId = decoded.userId;
        next();
    }
    else {
        res.status(401).json({
            message : "Invalid token"
        })
    }
}


module.exports = {
    authMiddleware
}