require('dotenv').config({ debug: false});

const express = require('express');
const mongoose =  require('mongoose');
const cors = require('cors');
const bodyParser = require ('body-parser');

const app = express();
app.use(express.json());
app.get("/" , (req , res)=>{
    res.json({
        name : "Neeraj Prajapati",
        age : 45,
        salary : 200,
        class : "good"
    })
})

//mongo db connect
mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log("database Connected successfully")
}).then(()=>{
    app.listen(process.env.PORT , ()=>{
        console.log(`server running on http://localhost:${process.env.PORT}`)
    })
})