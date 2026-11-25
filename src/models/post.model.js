const mongoose = require("mongoose");

const PostSchema = new mongoose.Schema({
    image: String,
    caption: String
})

const postModel = mongoose.model("post", postSchema);

module.exports = postModel;