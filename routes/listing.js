const express = require("express");
const router = express.Router();
const wrapAsync = require('../utils/wrapAsync.js');
const Listing = require("../models/listings.js");
const {listingSchema} = require("../schema.js");
const ExpressError = require("../utils/ExpressError.js");
const {isloggedIn,isOwner,validateListing} = require("../middleware.js");
const ListingControllers = require("../controllers/listing.js");
const multer = require("multer");
const {storage} = require("../cloudConfig.js");
const upload = multer({storage});


router
.route("/")
.get(wrapAsync(ListingControllers.index))
.post(
    isloggedIn,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(ListingControllers.createListing)
);

///new route
router.get("/new",isloggedIn,wrapAsync(ListingControllers.newListing) ); 
    
// In your listings router file (e.g., routes/listings.js)
// Make sure to import your Listing model, e.g., const Listing = require("../models/listing.js");

router.get("/search", async (req, res) => {
  try {
    const { destination, category } = req.query;
    let query = {};

    if (destination) {
      // Case-insensitive search on title, location, and country
      query.$or = [
        { title: { $regex: destination, $options: "i" } },
        { location: { $regex: destination, $options: "i" } },
        { country: { $regex: destination, $options: "i" } }
      ];
    }

    if (category && category !== 'All Categories') {
      query.category = category;
    }

    const allListings = await Listing.find(query);

    res.render("listings/index", { allListings });
  } catch (e) {
    console.error(e); // Log the error for debugging
    req.flash("error", "Something went wrong during the search.");
    res.redirect("/listings");
  }
});

//show route
router.
route("/:id")
.get(wrapAsync(ListingControllers.showListing))
.put(
    isloggedIn,
    isOwner,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(ListingControllers.updateListing)
)
.delete(
    isloggedIn,
    isOwner,
    wrapAsync(ListingControllers.deleteListing)
);


//edit route
router.get("/:id/edit",isloggedIn,isOwner,wrapAsync(ListingControllers.editListing));

module.exports = router;