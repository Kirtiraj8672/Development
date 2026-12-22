const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const reviewSchema = new Schema({
    comment : {
        type : String
    },
    rating : {
        type : Number ,
        min : 1, 
        max : 5, 
    },
    createdAt : {
        type : Date,
        default : Date.now(), //current date will be set as deafult  
    }
});

modeule.exports = mongoose.model("Review", reviewSchema);
