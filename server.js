const mongoose = require("mongoose")
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(cors());

const userRoutes = require("./Routers/userRouter");
app.use("/api/user" , userRoutes);

mongoose.connect(process.env.MONGO_URL)
.then(()=>{
    console.log("MongoDB connected");
})
.catch((err)=>{
    console.log("MongoDB not connected",err);
})

app.listen(5000,()=>{
    console.log("Server is running on the port 5000");
});