const express = require("express");
const { authMiddleware } = require("./middleware");
const {todoModel , userModel} = require("./models");
const app = express();
app.use(express.json());


app.post('/signup',async (req,res) => {
    const username = req.body.username;
    const password = req.body.password;

    const existingUser = await userModel.findOne({      // Using await as this is a DB call
        username : username,
        password : password
    });

    if(existingUser) {
        res.status(411).json({
            message : "User already exists"
        })
        return;
    }

    const newUser = await userModel.create({        // Using await as this is a DB call
        username : username,
        password : password
    });

    res.status(200).json({
        id : newUser._id,
        message : "User created successfully"
    })

    
})

app.post('/signin',async (req,res) => {
    const username = req.body.username;
    const password = req.body.password;

    const userExists = await userModel.findOne({
        username : username,
        password : password
    })

    if(!userExists) {
        res.status(411).json({
            message : "User does not exists"
        })
        return;
    }
    
    const token = jwt.token({
        userId : userExists._id
    },'goutamraj123')
})

app.post('/todo',authMiddleware,(req,res) => {
    const userId = req.userId;
})

app.get('/todo',authMiddleware,(req,res) => {
    const userId = req.userId;
})

app.listen(3000)