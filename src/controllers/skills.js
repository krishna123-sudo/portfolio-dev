const { createSkillService, getSkillService } = require("../service/skills");

const createSkillsController = async (req, res) => {
    try {
        const data = req.body;
        const result = await createSkillService(data);

        res.status(200).json(result);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
}


const getSkillsController = async (req, res) => {
    try {
        const result = await getSkillService();
        res.status(200).json(result);
    } catch (err) {
        res.status(400).json({ message: err.message })
    }
}

module.exports = { createSkillsController, getSkillsController };