const Listing = require("../models/listings.js");

//index route
module.exports.index = async (req,res)=>{
    const allListings = await Listing.find({});
    res.render("listings/index.ejs",{allListings});
    };

//new route
    module.exports.newListing = async (req,res)=>{
    res.render("listings/new.ejs");
    };

    //show route
    module.exports.showListing =async (req,res)=>{
    const {id} = req.params;
    const listing = await Listing.findById(id).populate({path:"review",
        populate: {
            path:"author",
        }
    })
    .populate("owner");
    if(!listing){
        req.flash("error","Cannot find that listing");
        return res.redirect("/listings");
    }
    res.render("listings/show.ejs",{listing});
    };

//create route
    module.exports.createListing =async (req,res,next)=>{
            let url = req.file.path;
            let filename = req.file.filename;
            const listing = new Listing(req.body.listing);
            listing.owner = req.user._id;
            listing.image = {url,filename};
            console.log(listing);
            await listing.save();
                req.flash("success","Successfully made a new listing");
                res.redirect("/listings");
    };

//edit route
    module.exports.editListing =async (req,res)=>{
        let {id} = req.params;
        let listing = await Listing.findById(id); 
         if(!listing){
        req.flash("error","Cannot find that listing");
        return res.redirect("/listings");
    }
        res.render("listings/edit.ejs",{listing});
        
    };
//update route
    module.exports.updateListing =async (req,res)=>{
        let {id} = req.params;
        let listing = await Listing.findByIdAndUpdate(id,{...req.body.listing});

        if(typeof req.file !== "undefined"){
            let url = req.file.path;
            let filename = req.file.filename;
            listing.image = {url,filename};
            await listing.save();
        }
        req.flash("success","Successfully updated listing");
        res.redirect(`/listings/${id}`);
    };

//destroy route
    module.exports.deleteListing =async (req,res)=>{
        let {id} = req.params;
        let deletedlistings=await Listing.findByIdAndDelete(id);
        req.flash("success","Successfully deleted listing");
        res.redirect("/listings");
    };