const express = require("express");
const router = express.Router({mergeParams:true});
const wrapAsync = require('../utils/wrapAsync.js');
const Review = require("../models/review.js");
const ExpressError = require("../utils/ExpressError.js");
const Listing = require("../models/listings.js");
const {validateReview,isloggedIn, isReviewAuthor}=require("../middleware.js");
const ReviewsControllers = require("../controllers/reviews.js")



//rview
    //post
    router.post("/",isloggedIn,validateReview,wrapAsync(ReviewsControllers.postReviews));

    router.delete("/:reviewId",isloggedIn, isReviewAuthor, wrapAsync(ReviewsControllers.destroyReviews));

    module.exports = router;