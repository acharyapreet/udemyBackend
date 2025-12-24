const { authService } = require("../service/authService");

async function authController(req, res) {
    try {
        const response = await authService(req.body);

        res.cookie("authToken", response, {
            httpOnly : true,
            secure : false,
            maxAge : 7 * 24 * 60 * 60 * 1000 // 7 days
        });
        return res.status(200).json({
            success : true,
            error : {},
            data : response,
            message : "user Logged in successfully!!"
        })
    } catch (error) {
        console.log("problem at authController : ", error);
        return res.status(error.statusCode || 500).json({
            success : false,
            error : error,
            data : {},
            message : error.message
        })
        
    }
}

module.exports = {
    authController
};