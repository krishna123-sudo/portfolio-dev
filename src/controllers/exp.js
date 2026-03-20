const { createExpService, getExperienceService } = require("../service/exp");

const createExp = async (req, res) => {
    try {
        const data = req.body;
        const result = await createExpService(data);

        res.status(200).json(result);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
}

const getExperienceController = async (req, res) => {
    try {
        const result = await getExperienceService();

        res.status(200).json(result);
    } catch (err) {
        res.status(400).json({ message: err.message })
    }
}

module.exports = { createExp, getExperienceController }