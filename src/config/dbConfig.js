const serverConfig = require('../config/serverConfig')
const mongoose = require('mongoose');
async function connectDB() {
    try {
        await mongoose.connect(serverConfig.DB_URL)
        console.log("successfuly connected to mongodb server")
    } catch (error) {
        console.log("not able to connect to the database : ", error)
    }
}

module.exports = connectDB;