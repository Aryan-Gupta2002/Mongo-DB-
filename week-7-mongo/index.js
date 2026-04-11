const express = require('express');
const app = express();
// Database code is in different file
const jwt = require('jsonwebtoken');
const JWT_SECRET = "";
const db = require('./db');
const { mongoose } = require('mongoose');
mongoose.connect("connection string");
app.use(express.json());

app.post('/signup',async function(req,res){
    const email = req.body.email;
    const password = req.body.password;
    const name = req.body.name;
    
    await db.userModel.create({
        email:email,
        password:password,
        name:name
    })
    res.json({
        msg:"You are signed up"
    })
});

app.post('/signin',async function(req,res){
    const email = req.body.email;
    const password = req.body.password;

    const user = await db.userModel.findOne({
        email:email,
        password:password
    });
    console.log(user);
    if(user){
        const token = jwt.sign({
            // in this case we are not passing username for unique identification.
            // We are passing user's id (_id) which was in the Compass database of User's collection
            id : user._id
        },JWT_SECRET);
        res.json({
            token:token
        });
        localStorage.getItem('token',token);
    }else{
        res.status(403).json({
            msg:"You are entering wrong credentials"
        })
    }
})

// Below two endpoints will be authenticated using JWTs
// Below endpoints are todo app's endpoints which we will access using frontend backend
app.post('/todo',function(req,res){
    const user = req.body.userID;

})

app.get('/todos',function(req,res){
        
})

app.listen(3000);