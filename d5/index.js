const express = require('express');
const jwt = require("jsonwebtoken")

const app = new express();

app.use(express.json());

const notes = [];
const users = [];


app.post("/signin", function(req,res) {
    const username = req.body.username;
    const password = req.body.password;

    const userExists = users.find(user => user.username === username && user.password === password);

    if(!userExists) {
        res.status(403).json({
            message : "Wrong credentials"
        })
        return;
    }

    const token = jwt.sign({
        username : username
    },'goutamraj1834');

    res.json({
        token : token
    })


})


app.post("/signup", function(req,res) {
    const username = req.body.username;
    const password = req.body.password;
    const userExists = users.find(user => user.username === username);
    if(userExists) {
        return res.status(403).json({
            message : "User already exists"
        })
    }
    users.push({
        username : username,
        password : password
    })
    res.json({
        message : "User signed up"
    })
})

app.post("/notes" , function(req,res) {

    // Extracting the token
    const token = req.headers.token;

    if(!token) {
        res.status(403).send({
            message : "You are not signed in"
        })
        return;
    }

    // Decoding the tokem
    const decoded = jwt.verify(token,'goutamraj1834'); 
    const username = decoded.username;

    if(!username) {
        res.status(400).json({
            message : "Bad request"
        })
        return;
    }

    // Adding the note and user
    const note = req.body.note;

    notes.push({note: note, username: username});
    res.json({
        message : "Done!"
    })
})


app.get("/notes", function(req,res) {
    const token = req.headers.token;

    if(!token) {
        res.status(403).send({
            message : "You are not signed in"
        })
        return;
    }

    // Decoding the tokem
    const decoded = jwt.verify(token,'goutamraj1834');
    const username = decoded.username;

    if(!username) {
        res.status(400).json({
            message : "Bad request"
        })
        return;
    }

    const userNotes = notes.filter(user=> user.username === username);
    res.json({
        notes : userNotes
    })
})

app.get("/" ,  (req,res) => {
    res.sendFile("/Users/goutamraj/Documents/learn_js/d5/frontend/index.html")
})

app.get("/signup" ,  (req,res) => {
    res.sendFile("/Users/goutamraj/Documents/learn_js/d5/frontend/signup.html")
})


app.get("/signin" ,  (req,res) => {
    res.sendFile("/Users/goutamraj/Documents/learn_js/d5/frontend/signin.html")
})


app.listen(3005)