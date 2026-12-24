//express
const express = require("express");
const app = express();

//requiring routes 
const users = require("./routes/user.js") 
app.use("/" , users);

app.get("/" , (req,res)=>{
    res.send("hi , i am root");
});




app.listen(3000 , () => {
    console.log("server is listening to 3000");
});