const mongoose = require("mongoose");

const {UserSchema} = require("../schemas/UsersSchema");

const UserModel = mongoose.model("user", UserSchema);

module.exports = {UserModel};