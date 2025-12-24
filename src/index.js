const express = require('express');
const bodyParser = require('body-parser');
const connectDB = require('./config/dbConfig');
const serverConfig = require('./config/serverConfig');
const userRoute = require('./route/userRoute');
const authRouter = require('./route/authRoute');
const app = express();

//for reading requests
app.use(bodyParser.json())
app.use(bodyParser.text())
app.use(bodyParser.urlencoded())

// for connecting with routes
app.use('/users', userRoute);
app.use('/auth', authRouter);


app.listen(serverConfig.PORT, () => {
    connectDB();
    console.log(`server started at port ${serverConfig.PORT}`);

});