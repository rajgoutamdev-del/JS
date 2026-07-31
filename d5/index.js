const express = require('express');

const app = new express();

app.use(express.json());

const notes = [];

app.post("/notes" , function(req,res) {
    const note = req.body.note;

    notes.push(note);
    res.json({
        message : "Done!"
    })
})


app.get("/notes", function(req,res) {
    res.json({
        notes
    })
})

app.get("/" ,  (req,res) => {
    res.sendFile("/Users/goutamraj/Documents/learn_js/d5/frontend/index.html")
})


app.listen(3005)