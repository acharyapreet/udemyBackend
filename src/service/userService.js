const { findUser, createUser } = require("../repository/userRepository");

async function userService(userDetails) {
    const user = await findUser({
        email : userDetails.email,
        mobileNo : userDetails.mobileNo
    });

    if(user){
        throw{
            reason : "user with that email or mobile number already exist please use new", statusCode : 400
        }
    }
let profileImage = '';
i

    const newUser = await createUser({
        name : userDetails.name,
        email : userDetails.email,
        mobileNo : userDetails.mobileNo,
        password : userDetails.password,
        role : userDetails.role
    });

    if(!newUser){
        throw{
            reason : "not able to create new user", statusCode : 500
        }
    }
    return newUser;
}

module.exports = {userService};