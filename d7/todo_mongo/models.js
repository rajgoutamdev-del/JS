const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://rajgoutamdev_db_user:yjsCbkH0w2ufOaUB@cluster0.t50sr5x.mongodb.net/todo")

const userSchema = new mongoose.Schema({
    username : String,
    password : String
})

const todoSchema = new mongoose.Schema({
    title : String,
    description : String,
    userId : mongoose.Types.ObjectId
})

const userModel = mongoose.model("users", userSchema);
const todoModel = mongoose.model("todos", todoSchema);

module.exports = {
    userModel : userModel,
    todoModel : todoModel
}