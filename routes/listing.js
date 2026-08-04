const express = require('express');
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const path = require("path");

const { isLoggedIn, isOwner, validateListing } = require('../middleware.js');
const multer=require('multer');
const {storage}=require('../cloudConfig.js');
const upload=multer({storage});


delete require.cache[require.resolve('../controllers/listings.js')];
const listingcontroller = require(path.join(__dirname, '../controllers/listings.js'));

router.route('/')
  .get(wrapAsync(listingcontroller.index))
  .post(isLoggedIn, upload.single('image'), validateListing, wrapAsync(listingcontroller.create));

router.get('/new', isLoggedIn, listingcontroller.renderNewForm);

router.route('/:id')
  .get(wrapAsync(listingcontroller.show))
  .put(isLoggedIn, isOwner, upload.single('image'), validateListing, wrapAsync(listingcontroller.update))
  .delete(isLoggedIn, isOwner, wrapAsync(listingcontroller.destroy));




router.get('/:id/edit', isLoggedIn, isOwner, wrapAsync(listingcontroller.edit));

module.exports = router;



