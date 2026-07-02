const express = require("express");
const router = express.Router();

const Restaurant = require("../models/Restaurant");

router.get("/", async (req, res) => {

    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 20;

    const restaurants = await Restaurant.find()
        .skip((page - 1) * limit)
        .limit(limit);

    res.json(restaurants);

});

module.exports = router;