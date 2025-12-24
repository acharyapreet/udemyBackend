const userSchema = require('../schema/userSchema');
async function findUser(parameters) {
    try {
        const response = await userSchema.findOne({...parameters});
        return response;
    } catch (error) {
        console.log("not able to find user in userRepo :", error);
    }
}

async function createUser(userDetails){
    try {
        const user = await userSchema.create(userDetails);
        return user;
    } catch (error) {
        console.log("not able to create user in userRepo :", error);
        
    }
}



module.exports = {
    findUser,
    createUser
};