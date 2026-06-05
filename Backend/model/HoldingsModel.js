const mongoose = require("mongoose");
const { HoldingsSchema } = require("../schemas/HoldingsSchema");

// Model register
const HoldingsModel = mongoose.model("holding", HoldingsSchema);

module.exports = { HoldingsModel };