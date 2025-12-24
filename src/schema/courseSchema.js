const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    courseName : {
        type : String,
        required : true,
        trim : true
    },instructor : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User',
        required : true
    },courseDescription : {
        type : String,
        trim : true
    }, courseContent : [
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : "Section"
        }
    ], ratingAndReviews : [
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : "RatingAndReview"
        }
    ], price : {
        type : Number,
        default : 0
    }, thumbnail : {
        type : String
    }, studentsEnrolled : [
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : "User"
        }
    ]
}, {
    timestamps : true
});

module.exports = mongoose.model("Course", courseSchema);