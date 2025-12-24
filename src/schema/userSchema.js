const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    name :{
        type : String,
        required : [true, "name is required"],
        trim : true
    }, profileImage : {
        type : String,
    },
    email : {
        type : String,
        trim : true,
        required : [true, "email is required"],
        unique : [true, "email should be unique"],
        // match : ["^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$", "not a valid email"]
    }, mobileNo : {
        type : String,
        required : [true, "mobile number is required"],
        unique : [true, "mobile number should be unique"],
        minLength : [true, "mobile number should be of length 10"],
        maxLength : [true, "mobile number should be of length 10"]
    }, password : {
        type : String,
        required : [true, "password is required"]
    }, accountType : {
        type : String,
        enum : ["ADMIN", "STUDENT", "TEACHER"],
        default : "STUDENT"
    }, courses : [
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : "Course"
        }
    ]
}, {
    timestamps : true
});

userSchema.pre('save', async function(){
    if(!this.isModified('password')) return next();

    const hashedPassword = await bcrypt.hash(this.password, 10);
    this.password = hashedPassword;
    next();
})

const User = mongoose.model("User", userSchema);
module.exports = User;