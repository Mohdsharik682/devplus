const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

email: {
  type: String,
  required: false,
},

  password: {
    type: String,
  },

  githubId: {
    type: String,
  },

  githubUsername: {
    type: String,
  },

  githubAvatar: {
    type: String,
  },

  githubAccessToken: {
    type: String,
  },
});

module.exports = mongoose.model("User", userSchema);