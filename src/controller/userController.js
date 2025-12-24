const userService = require("../service/userService");

async function userController(req, res) {
    try {
            const response = await userService(req.body);
            console.log(response);
            return res.status(201).json({
                success : true,
                error : {},
                data : response,
                message : "successfully created new user"
            })
    } catch (error) {
        return res.status(error.statusCode).json({
            success : false,
            error : error,
            data : {},
            message : "not able to create new user"
        })
    }
}

module.exports = {userController};