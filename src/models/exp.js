const mongoose = require("mongoose");

const experienceSchema = new mongoose.Schema({
    company: {
        type: String,
        required: true
    },
    role: {
        type: String,
        required: true
    },
    description: {
        type: String
    },
    startDate: {
        type: Date,
        required: true
    },
    endDate: {
        type: Date
    },
    isCurrent: {
        type: Boolean,
        default: false
    },
    location: {
        type: String
    },
    techStack: {
        type: [String]
    }
}, { timestamps: true });

module.exports = mongoose.model("Experience", experienceSchema);