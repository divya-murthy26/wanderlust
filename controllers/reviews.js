const Listing = require("../models/listings.js");
const Review = require("../models/review.js");

module.exports.postReviews = async (req,res)=>{
        let {id} = req.params;
        let listing = await Listing.findById(id);
        let review = new Review(req.body.review);
        review.author = req.user._id;
        listing.review.push(review);
        await review.save();
        await listing.save();
        req.flash("success","Successfully added a review!");
        res.redirect(`/listings/${listing._id}`);
    };


    module.exports.destroyReviews = async (req,res)=>{
        let {id,reviewId} = req.params;
        await Listing.findByIdAndUpdate(id,{$pull:{review:reviewId}});
        await Review.findByIdAndDelete(reviewId);
        req.flash("success","Successfully deleted a review!");
        res.redirect(`/listings/${id}`);
    };