const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    level: {
        type: String,
        required: true,
        enum: ["Beginner", "Intermediate", "Advanced"]
    },
    category: {
        type: String
    },
    icon: {
        type: String
    }
}, { timestamps: true });

module.exports = mongoose.model("Skill", skillSchema);