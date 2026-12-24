const express = require("express");
const router = express.Router();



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