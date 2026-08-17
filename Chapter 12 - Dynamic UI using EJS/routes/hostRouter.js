// Core Module
const path = require('path');

// External Module
const express = require('express');
const hostRouter = express.Router();

// Local Module
const rootDir = require("../utils/pathUtil");
const { getAddHome } = require('../controllers/homes');
const {homeRegister} = require('../controllers/homes')

hostRouter.get("/add-home", getAddHome);



hostRouter.post("/add-home",homeRegister )

exports.hostRouter = hostRouter;
