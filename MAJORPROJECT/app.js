//express
const express = require("express");
const app = express();

//url encoder 
app.use(express.urlencoded({extended: true}));

//module importing 
const Listing = require("./models/listing");

//mongoose
const mongoose = require("mongoose");

main().then(()=>{
    console.log("connected to DB");
}).catch((err)=>{
    console.log(err);
});
async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
}

//ejs
const path = require("path");
app.set("views" , path.join(__dirname,"views"));
app.set("view engine" ,"ejs");

//method-override 
const methodOverride = require("method-override");
app.use(methodOverride("_method"));

//ejs-mate
const ejsMate = require("ejs-mate");
app.engine("ejs" , ejsMate);

//to use static file and css file 
app.use(express.static(path.join(__dirname,"/public")));

//importing wrapAsync and ExpressError from util
const wrapAsync = require("./utils/wrapAsync");
const ExpressError = require("./utils/ExpressError");

//importing joi schema validation
const{listingSchema,reviewSchema} = require("./schema.js");

//requiring review model , module importing 
const Review = require("./models/review.js");

//requiring listing route 
const listings = require("./routes/listing.js");

//using listing 
app.use("/listings", listings);



//root
app.get("/" , (req,res) => {
    res.send("hi i am groot");
})

//validation of schema in middleware form 

const validateListing = (req , res , next) => {
    let {error} = listingSchema.validate(req.body);
        if(error){
            let errMsg = error.details.map((el) => el.message).join(",");
            throw new ExpressError(400,errMsg);
        }else{
            next();
        }
}

//validation of review in middleware form 

const validateReview = (req , res , next) => {
    let {error} = reviewSchema.validate(req.body);
        if(error){
            let errMsg = error.details.map((el) => el.message).join(",");
            throw new ExpressError(400,errMsg);
        }else{
            next();
        }
}

//test route 
// app.get("/testListing" , async(req,res) => {
//     let sampleListing = new Listing({
//         title : "My New Villa",
//         description:"by the beach",
//         price: 1200,
//         location: "Calangute , Goa",
//         country: "India"
//     })
//    await sampleListing.save();
//    console.log("Sample was saved ");
//    res.send("successful testing");
// })



// Catch-all route: Handles requests to undefined routes and throws a 404 error
app.all( "/{*splat}" , (req, res, next) => {
    next(new ExpressError(404, "Page Not Found!!!"));
});


//middleware
app.use((err,req,res,next)=>{
    let{statusCode = 500 , message = "Something went wrong!!! " } = err;
    res.status(statusCode).render("error.ejs",{message});
    //res.status(statusCode).send(message);
});

app.listen(8080 , () => {
    console.log("server is listing to port 8080");
});

