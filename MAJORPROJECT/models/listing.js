//mongoose 
const mongoose = require("mongoose");
const Schema = mongoose.Schema;

//review module requiring 
const Review = require("./review.js");

const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    image: {
        type: String,
        default: "https://images.unsplash.com/photo-1792607851482-8f7874e269b7?q=80&w=987&auto=format&fit=crop",
        set: (v) =>
            v === ""
                ? "https://images.unsplash.com/photo-1792607851482-8f7874e269b7?q=80&w=987&auto=format&fit=crop"
                : v,
    },
    price: {
        type: Number,
        required: true,
        min: 0,
    },
    location: {
        type: String,
    },
    country: {
        type: String,
    },
    reviews: [
            {
                type: Schema.Types.ObjectId,
                ref: "Review",
        },
    ]
});

listingSchema.post("findOneAndDelete", async (listing) => {
    if(listing){
        await Review.deleteMany({_id : {$in:  listing.reviews}});
    }
})

const Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;