const { createProfileService, getProfile } = require("../service/profile");
const validateReq = require("../utils/validateReq");


const createProfileController = async (req, res) => {
    try {
        const data = req.body;

        validateReq(data);

        const result = await createProfileService(data)

        res.status(201).json(result)
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
}

const getProfileController = async (req, res) => {
    try {
        const result = await getProfile();
        res.status(200).json(result);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
}

module.exports = { createProfileController, getProfileController };