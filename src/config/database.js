const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = async () => {
    try {
        const url = process.env.MONGO_URL;
        await mongoose.connect(url);
    } catch (err) {
        console.log("DataBase connection failed")
        throw err;
    }
}

module.exports = connectDB;