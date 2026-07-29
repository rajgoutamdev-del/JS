const express = require("express");

const app = express();

app.use(express.json());    // this is used to handle post api calls


app.get('/', function(req,res) {
    res.sendFile('/Users/goutamraj/Documents/learn_js/d4/index.html')
})

app.post('/sum', function(req,res) {
    const a = parseInt(req.body.a);
    const b = parseInt(req.body.b);

    const sum = a + b;
    res.json({
        ans : sum
    })
}) 

app.listen(3002)