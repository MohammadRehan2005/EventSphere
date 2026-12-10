require("dotenv").config()
const express = require('express');
const mongoose = require("mongoose");
const cors = require("cors");
const { routes } = require('./App/routes/routes');

const App = express();

App.use(cors());  
App.use(express.json());

App.use("/routes",routes)


mongoose.connect(process.env.MONGO_URI).then(() => {
    const PORT = process.env.PORT || 5000
    App.listen(PORT, () => {
        console.log("Server start", PORT)
    })
})
.catch(err => console.log(err));
