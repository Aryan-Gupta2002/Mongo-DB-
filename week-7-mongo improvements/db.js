const mongoose = require('mongoose');
const Schema = mongoose.Schema;     // Schema is a class from mongoose
const ObjectId = mongoose.ObjectId; // ObjectId is more of a datastructure.

// Defining Schema 1
const User = new Schema({
    email : {type:String,unique:true},
    password : String,
    name : String
})

// Defining Schema 2
const Todo = new Schema({
    title: String,
    done: Boolean,
    userId : ObjectId
})

// Now we have schemas, we need to export and use them with help of models. 
const userModel = mongoose.model('users',User);
const todoModel = mongoose.model('todos',Todo);

// Now our models to the backend 
module.exports={
    userModel:userModel,
    todoModel:todoModel
}