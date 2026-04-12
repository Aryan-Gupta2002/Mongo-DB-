const express = require('express');
const app = express();
// Database code is in different file
const jwt = require('jsonwebtoken');
const JWT_SECRET = "";
const db = require('./db');
const { mongoose } = require('mongoose');
mongoose.connect("connection string");
const bcrypt = require('bcrypt'); 
const {z} = require('zod'); 
app.use(express.json());

app.post('/signup',async function(req,res){
    // Input Validation is required
    // Example of input we want from request body
    // {
    //     email:String,
    //     password:String,
    //     name:String
    // }
    // Step1: -- we pass this expected schema to zod object for validation
    const requiredInputBody = z.object({
        email:z.string().email().min(3).max(30),
        password:z.string().min(5).max(20),
        name:z.string().min(3).max(30)
    })
    // Step2: -- Parsing the object
    // const parsedData = requiredInputBody.parse(req.body);        // OR
    const parsedData = requiredInputBody.safeParse(req.body);   // it returns two outputs. We can destructure the O/P also.
    if(!parsedData.success){
        res.json({
            msg:"Input is not in correct format",
            error:parsedData.error
        })
        return;
    }
    const email = req.body.email;
    const password = req.body.password;
    const name = req.body.name;
    let errCaught = false;
    try{
        const hashedPass = await bcrypt.hash(password,5);
        await db.userModel.create({
            email:email,
            password:hashedPass,
            name:name
        })
    }catch(e){
        res.json({
            msg:"User already exists"
        });
        errCaught = true;
    }
    if(!errCaught){
        res.json({
            msg:"You are signed up"
        })
    }
});

app.post('/signin',async function(req,res){
    const email = req.body.email;
    const password = req.body.password;

    const response = await db.userModel.findOne({
        email:email,
    });
    if(!response){
        res.status(403).json({
            msg:"You are entering wrong credentials"
        })
    return;
    }
    const passwordMatch = await bcrypt.compare(password,response.password);

    if(passwordMatch){
        const token = jwt.sign({
            // in this case we are not passing username for unique identification.
            // We are passing user's id (_id) which was in the Compass database of User's collection
            // _id is not a string but an object so we must first convert it to string
            id : response._id.toString()
        },JWT_SECRET);
        res.json({
            token:token
        });
    }else{
        res.status(403).json({ 
            msg:"You are entering wrong credentials"
        })
    }
})

// auth middleware for authentication
function auth(req,res,next){
    const token = req.headers.token;
    const decodedInfo = jwt.verify(token,JWT_SECRET);

    if(decodedInfo){
        req.userID = decodedInfo.id;
        next();
    }else{
        res.status(403).json({
            msg:"wrong Credentials"
        });
    }
};

// Below two endpoints will be authenticated using JWTs
// Below endpoints are todo app's endpoints which we will access using frontend backend
app.post('/todo',auth,async function(req,res){
    const userID = new mongoose.Types.ObjectId(req.userID);
    const title = req.body.title;
    const done = req.body.done;
    let todo = await db.todoModel.create({
        userId:userID,
        title,
        done
    })
    console.log(todo);
    res.json({
        msg: "Todo created"
    })
})

app.get('/todos',auth,async function(req,res){
    const userID = new mongoose.Types.ObjectId(req.userID);
    const todos = await db.todoModel.find({
        userId:userID
    })
    console.log(userID);
    console.log(todos);
    res.json({
        todos
    })
})

app.listen(3000);