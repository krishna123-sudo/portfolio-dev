const Profile = require("../models/profile")

const createProfileService = async (data) => {


    const profile = new Profile(data)

    const result = await profile.save();

    return {
        data: result
    }
}

const getProfile = async () => {

    const result = await Profile.find({})
    return {
        data: result
    }
}

module.exports = { createProfileService, getProfile }