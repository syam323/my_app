const mongoose = require("mongoose");

module.exports = mongoose.model(
    "Neighborhood",
    new mongoose.Schema({}, {
        strict: false,
        collection: "neighborhoods"
    })
);
