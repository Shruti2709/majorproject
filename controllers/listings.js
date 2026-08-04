const Listing = require("../models/listing");
const ExpressError = require("../utils/ExpressError");

module.exports.index = async (req, res, next) => {
  try {
    const { category, q } = req.query;
    let listings = [];

    if (q) {
      listings = await Listing.find({
        title: { $regex: q, $options: "i" },
      });
    } else if (category && category !== "all") {
      listings = await Listing.find({
        category: { $regex: new RegExp(`^${category}$`, "i") },
      });
    } else {
      listings = await Listing.find({});
    }

    res.render("listings/index", {
      listings,
      category: category || "all",
      query: q || "",
    });
  } catch (e) {
    next(e);
  }
};

module.exports.renderNewForm = (req, res) => {
  res.render("listings/new");
};

module.exports.create = async (req, res, next) => {
  try {
    const listingData = req.body.listing;
    if (!listingData || !listingData.category) {
      throw new ExpressError(400, "Invalid listing data");
    }
    const listing = new Listing(listingData);
    if (req.file) {
      listing.image = { url: req.file.path, filename: req.file.filename };
    }
    listing.owner = req.user._id;
    await listing.save();
    req.flash("success", "New listing created!");
    res.redirect(`/listings/${listing._id}`);
  } catch (e) {
    next(e);
  }
};

module.exports.show = async (req, res, next) => {
  try {
    const { id } = req.params;
    const listing = await Listing.findById(id)
      .populate("owner")
      .populate({
        path: "reviews",
        populate: { path: "author" },
      });
    if (!listing) throw new ExpressError("Listing not found", 404);
    res.render("listings/show", { listing });
  } catch (e) {
    next(e);
  }
};

module.exports.edit = async (req, res, next) => {
  try {
    const { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) throw new ExpressError(404, "Listing not found");
    res.render("listings/edit", { listing, orgImg: listing.image && listing.image.url });
  } catch (e) {
    next(e);
  }
};

module.exports.update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const listing = await Listing.findByIdAndUpdate(id, req.body.listing, { new: true, runValidators: true });
    if (!listing) throw new ExpressError(404, "Listing not found");
    if (req.file) {
      listing.image = { url: req.file.path, filename: req.file.filename };
      await listing.save();
    }
    req.flash("success", "Listing updated!");
    res.redirect(`/listings/${listing._id}`);
  } catch (e) {
    next(e);
  }
};

module.exports.destroy = async (req, res, next) => {
  try {
    const { id } = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success", "Listing deleted!");
    res.redirect("/listings");
  } catch (e) {
    next(e);
  }
};





