const mongoose = require("mongoose");

const nodeSchema = new mongoose.Schema({
    title: String,
    description: String,
})

const Note = mongoose.model("note", nodeSchema)

module.exports = Note

