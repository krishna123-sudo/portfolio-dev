const Experience = require("../models/exp")

const createExpService = async (data) => {
    const experience = new Experience(data);
    const result = await experience.save();

    return {
        data: result
    }
}

const getExperienceService = async () => {
    const result = await Experience.find({});
    return {
        data: result
    }
}

module.exports = { createExpService, getExperienceService }