const mongoose = require("mongoose");

module.exports = mongoose.model(
    "Restaurant",
    new mongoose.Schema({}, {
        strict: false,
        collection: "restaurants"
    })
);