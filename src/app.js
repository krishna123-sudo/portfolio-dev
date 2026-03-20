const express = require("express");
const connectDB = require("./config/database");
const cors = require("cors");
const Profile = require("./models/profile");
const { createProfileController, getProfileController } = require("./controllers/profile");
const { createProjectController, getProjectController } = require("./controllers/project");
const { createSkillsController, getSkillsController } = require("./controllers/skills");
const { createExp, getExperienceController } = require("./controllers/exp");
const { sendConatctController } = require("./controllers/contact");

const app = express();
app.use(express.json());
app.use(cors());


const PORT = 3000;

app.get("/profile", getProfileController);

app.post("/profile", createProfileController)

app.post("/project", createProjectController)

app.get("/project", getProjectController);

app.post("/skills", createSkillsController);

app.get("/skills", getSkillsController);

app.post("/experience", createExp)

app.get("/experience", getExperienceController)

app.post("/contact", sendConatctController)


connectDB().then(() => {
    console.log("databse connection is sucessfull");
    app.listen(PORT, () => {
        console.log(`server is running on a ${PORT}`)
    })
}).catch((err) => {
    console.log(err);
})