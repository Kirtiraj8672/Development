const express = require("express");
const router = express.Router();


//index route 
router.get("/listings" , wrapAsync(async (req,res) => {
    const allListings = await Listing.find({});
    res.render("listings/index.ejs" , {allListings});
}));

//new route
router.get("/listings/new" , (req,res) => {
    res.render("listings/new.ejs");
});

//show route 
router.get("/listings/:id" , wrapAsync(async(req,res) => {
    let {id} = req.params;
    const listing = await Listing.findById(id).populate("reviews");
    res.render("listings/show.ejs" , {listing});
}));

// Create route
router.post("/listings",validateListing, wrapAsync(async (req, res) => {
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
    
//edit route 
router.get("/listings/:id/edit" , wrapAsync(async (req,res) => {
    let{id} = req.params;
    const listing =await Listing.findById(id);
    res.render("listings/edit.ejs" , {listing});
}));

//update route 
router.put("/listings/:id" ,validateListing, wrapAsync(async(req,res) => {


    // //due to client mistake server can not handle this error 
    //     if(!req.body.listing){
    //         throw new ExpressError(400, "send valid data for listing "); 
    //     }

    let {id} = req.params;
    await Listing.findByIdAndUpdate(id,{...req.body.listing})
    res.redirect(`/listings/${id}`);

}));

//DELETE ROUTE 
router.delete("/listings/:id", wrapAsync(async (req,res) => {
    let {id} = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);   
    console.log(deletedListing);
    res.redirect("/listings");
}));

//Reviews , post review route

router.post("/listings/:id/reviews" ,validateReview, wrapAsync( async(req,res) => {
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
router.delete("/listings/:id/reviews/:reviewId" , wrapAsync(async (req,res) => {
    let{ id, reviewId} = req.params;

    await Listing.findByIdAndUpdate(id , {$pull: {reviews : reviewId}});
    await Review.findByIdAndDelete(reviewId);

    res.redirect(`/listings/${id}`); 
    
}));

module.exports = router;