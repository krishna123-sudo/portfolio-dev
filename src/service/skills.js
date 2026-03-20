const Skills = require("../models/skills")

const createSkillService = async (data) => {
    const skills = new Skills(data);
    const result = await skills.save();

    return {
        data: result
    }
}

const getSkillService = async () => {
    const result = await Skills.find({});
    return {
        data: result
    }
}

module.exports = { createSkillService, getSkillService }