const dotenv = require('dotenv');
dotenv.config();
const mongoose = require('mongoose');
const express = require('express');
const app = express();
const methodOverride = require("method-override");
const morgan = require("morgan");
const Car = require('./models/cars.js');
const path = require("path");
//Connect to DB
const connect = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('connected');
};
app.use(express.static(path.join(__dirname, "public")));
app.get('/', async (req, res) => {
  res.render('index.ejs');
});
app.use(express.urlencoded({ extended: false }));
app.use(methodOverride('_method'))
// Route for /car/new
app.get("/cars/new", (req, res) => {
  res.render("cars/new.ejs");
});

// Route for GET /cars
app.get("/cars", async (req, res) => {
  const allCars = await Car.find();
  res.render("cars/index.ejs", { cars: allCars });
});

// Route for POST /cars
app.post("/cars", async (req, res) => {
  if (req.body.forSale === "on") {
    req.body.forSale = true;
  } else {
    req.body.forSale = false;
  }
  await Car.create(req.body);
  res.redirect("/cars/new");
});
// Route for getting a car ID
app.get("/cars/:carId", async (req, res) => {
  const foundCar = await Car.findById(req.params.carId);
  res.render("cars/show.ejs", { car: foundCar });
});
//Route for DELETE
app.delete("/cars/:carId", async (req, res) => {
  await Car.findByIdAndDelete(req.params.carId);
  res.redirect("/cars");
});

//Route for EDIT
app.get("/cars/:carId/edit", async (req, res) => {
  const foundCar = await Car.findById(req.params.carId);
  res.render("cars/edit.ejs", {
    car: foundCar,
  });
});

app.put("/car/:carId", async (req, res) => {
  if (req.body.forSale === "on") {
    req.body.forSale = true;
  } else {
    req.body.forSale = false;
  }
  await Car.findByIdAndUpdate(req.params.carId, req.body);
  res.redirect(`/cars/${req.params.carId}`);
});

//Listening on Port 3000
app.listen(3000, () => {
  console.log(`Listening on Port 3000`);
});

//Connect to DB
connect();