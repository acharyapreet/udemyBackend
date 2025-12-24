const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const { findUser } = require("../repository/userRepository");
const { JWT_SECRET, JWT_EXPIRY } = require('../config/serverConfig');

async function authService(authDetails) {
    try {
        const email = authDetails.email;
        const plainPassword = authDetails.password;
        //checking the user with given email
        const user = await findUser({email});

        if(!user){
            throw{
                reason: "user not present please first sign up", statusCode : 404
            }
        }    
        //cheching password
        const isPasswordValid = await bcrypt.compare(plainPassword, user.password);
        if(!isPasswordValid){
            throw{
                reason : "password is invalid", statusCode : 401
            }
        }
        const token = jwt.sign({email : user.email, id : user._id}, JWT_SECRET, {
            expiresIn : JWT_EXPIRY
        })

        return token;
    } catch (error) {
        console.log('error in authService: ', error);
    }

}

module.exports = {
    authService
};
