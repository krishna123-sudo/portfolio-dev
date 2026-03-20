const { createProject, getProject } = require("../service/project");

const createProjectController = async (req, res) => {
    try {
        const data = req.body;
        const result = await createProject(data);

        res.status(201).json(result);

    } catch (err) {
        res.status(200).json({ message: err.message });
    }
}


const getProjectController = async (req, res) => {
    try {
        const result = await getProject();

        res.status(200).json(result);
    } catch (err) {
        res.status(404).json({ message: err.message });
    }
}

module.exports = { createProjectController, getProjectController };