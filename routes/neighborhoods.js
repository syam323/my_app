const express = require("express");
const router = express.Router();

const Neighborhood = require("../models/Neighborhood");

router.get("/", async (req, res) => {

    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 20;

    const neighborhoods = await Neighborhood.find()
        .skip((page - 1) * limit)
        .limit(limit);

    res.json(neighborhoods);

});

module.exports = router;
