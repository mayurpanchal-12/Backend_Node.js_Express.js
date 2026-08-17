

// External Module
const express = require('express');
const userRouter = express.Router();

const {homeList} = require('../controllers/homes')


userRouter.get("/", homeList);

module.exports = userRouter;