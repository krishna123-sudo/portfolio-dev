const Contact = require("../models/contact")

const sendContactService = async (data) => {
    const conatct = new Contact(data);
    const result = await conatct.save();

    return {
        data: result
    }
}

module.exports = { sendContactService };