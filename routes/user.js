const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const {saveredirectUrl} = require("../middleware.js");
const userControllers = require("../controllers/user.js");


router
.route("/signup")
.get(userControllers.rendersigupform)
.post(wrapAsync(userControllers.signup));

router
.route("/login")
.get( userControllers.renderloginform)
.post(saveredirectUrl, passport.authenticate("local", 
    { failureRedirect: '/login',
         failureFlash: true })
 ,userControllers.login);

router.get("/logout", userControllers.logout);

module.exports = router;