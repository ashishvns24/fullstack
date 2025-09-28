const mongoose = require('mongoose');
const collectionName = 'user';
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
}, { collection: collectionName });

module.exports = mongoose.model("user",userSchema);
