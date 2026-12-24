const express = require("express");
const router = express.Router();

//module importing 
const Listing = require("../models/listing");
const Review = require("../models/review.js");

//importing wrapAsync and ExpressError from util
const wrapAsync = require("../utils/wrapAsync");
const ExpressError = require("../utils/ExpressError");

//importing joi schema validation
const{listingSchema,reviewSchema} = require("../schema.js");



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

const validateReview = (req, res, next) => {
    let { error } = reviewSchema.validate(req.body);

    if (error) {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
};



//index route 
router.get("/" , wrapAsync(async (req,res) => {
    const allListings = await Listing.find({});
    res.render("listings/index.ejs" , {allListings});
}));

//new route
router.get("/new" , (req,res) => {
    res.render("listings/new.ejs");
});

//edit route 
router.get("/:id/edit" , wrapAsync(async (req,res) => {
    let{id} = req.params;
    const listing =await Listing.findById(id);
    res.render("listings/edit.ejs" , {listing});
}));

//show route 
router.get("/:id" , wrapAsync(async(req,res) => {
    let {id} = req.params;
    const listing = await Listing.findById(id).populate("reviews");
    res.render("listings/show.ejs" , {listing});
}));

// Create route
router.post("/",validateListing, wrapAsync(async (req, res) => {
        //due to client mistake server can not handle this error 
        // if(!req.body.listing){
        //     throw new ExpressError(400, "send valid data for listing "); 
        // }
        
        // console.log("FORM DATA:", req.body);

        
        const newListing = new Listing(req.body.listing);

        // console.log("NEW LISTING:", newListing);

        await newListing.save();

        res.redirect("/listings");
        }
    ));
    


//update route 
router.put("/:id" ,validateListing, wrapAsync(async(req,res) => {


    // //due to client mistake server can not handle this error 
    //     if(!req.body.listing){
    //         throw new ExpressError(400, "send valid data for listing "); 
    //     }

    let {id} = req.params;
    await Listing.findByIdAndUpdate(id,{...req.body.listing})
    res.redirect(`/listings/${id}`);

}));

//DELETE ROUTE 
router.delete("/:id", wrapAsync(async (req,res) => {
    let {id} = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);   
    console.log(deletedListing);
    res.redirect("/listings");
}));

//Reviews , post review route

router.post("/:id/reviews" ,validateReview, wrapAsync( async(req,res) => {
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);

    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();

    // console.log("new responce saved");
    // res.send("new review saved");

    res.redirect(`/listings/${listing._id}`);    
}));

//delete review route
router.delete("/:id/reviews/:reviewId" , wrapAsync(async (req,res) => {
    let{ id, reviewId} = req.params;

    await Listing.findByIdAndUpdate(id , {$pull: {reviews : reviewId}});
    await Review.findByIdAndDelete(reviewId);

    res.redirect(`/listings/${id}`); 
    
}));

module.exports = router;