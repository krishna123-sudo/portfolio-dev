const mongoose = require("mongoose");


const profileSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    title: {
        type: String,
        required: true

    },
    bio: {
        type: String,
        required: true

    },
    email: {
        type: String,
        required: true

    },
    phone: {
        type: String,
        required: true

    },
    location: {
        type: String,
    },
    linkedin: {
        type: String
    },
    github: {
        type: String,
    },
    resume: {
        type: String,
        required: true
    },

}, { timestamps: true })

module.exports = mongoose.model("Profile", profileSchema)