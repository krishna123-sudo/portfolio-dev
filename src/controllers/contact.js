const { sendContactService } = require("../service/contact");

const sendConatctController = async (req, res) => {
    try {
        const data = req.body;

        const result = await sendContactService(data)

        res.status(201).json(result)
    } catch (err) {
        res.status(400).json({ message: err.message })
    }
}

module.exports = { sendConatctController };