const Project = require("../models/project");

const createProject = async (data) => {
    const project = await Project(data);

    const res = await project.save();

    return {
        data: res
    }
}

const getProject = async () => {
    const result = await Project.find({});

    return {
        data: result
    }
}

module.exports = { createProject, getProject };