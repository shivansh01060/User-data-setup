const { default: mongoose } = require("mongoose");
const Mongoose = require("mongoose");
Mongoose.connect(`mongodb://127.0.0.1:27017/UserData`);
const userSchema = Mongoose.Schema({
  name: String,
  email: String,
  image: String,
});
module.exports = mongoose.model("user", userSchema);
