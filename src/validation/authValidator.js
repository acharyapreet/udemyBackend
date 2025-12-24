const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/serverConfig');

async function isLoggedIn(req, res, next) {
    const token = req.cookie['authToken']

    if(!token){
        return res.status(401).json({
            success : false,
            data : {},
            error : "not authenticated",
            message : "no auth token provided"
        })
    }
    const decoded = jwt.verify(token, JWT_SECRET);

    // if token not correct
    if(!decoded){
        return res.status(401).json({
            success : false,
            data : {},
            error : "not authenticated",
            message : "no auth token provided"
        })        
    }
    // here token is correct

    req.user ={
        email : decoded.email,
        id : decoded.id
    }

    next();
}

module.exports = {
    isLoggedIn
}