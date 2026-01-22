const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const connectDB = require("./configuration/db.js");
const port = process.env.PORT || 8080;

const app = express();
app.use(express.json());

connectDB();




////
app.listen(port, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});


///// pass: IVEAqkv2cQC1HjPo
///// cluster: mongodb+srv://bereisagb_db_user:<db_password>@dienospietus.cneymfk.mongodb.net/?appName=DienosPietus