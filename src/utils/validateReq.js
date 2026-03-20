const validateReq = (data) => {
    const { name, title, bio, email, phone, resume } = data
    if (!name || !title || !bio || !email || !phone || !resume) {
        throw new Error("field are required");
    }
}

module.exports = validateReq;