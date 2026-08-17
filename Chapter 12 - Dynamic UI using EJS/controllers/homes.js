const home = require("../models/home");

let getAddHome = (req, res, next) => {
  res.render("addHome", { pageTitle: "Add Home to airbnb" });
};

let homeRegister = (req, res, next) => {
  let { houseName, price, location, rating, photoUrl } = req.body;

  const newHome = new home(
    houseName,
    price,
    location,
    rating,
    photoUrl
  );

  newHome.save();

  res.render("homeAdded", {
    pageTitle: "Home Added Successfully"
  });
};

let homeList = (req, res, next) => {
  home.fetchAll((registeredHomes) => {
    res.render("home", {
      registeredHomes: registeredHomes,
      pageTitle: "airbnb Home"
    });
  });
};

exports.getAddHome = getAddHome;
exports.homeRegister = homeRegister;
exports.homeList = homeList;