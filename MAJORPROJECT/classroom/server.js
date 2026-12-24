//express
const express = require("express");
const app = express();


app.get("/" , (req,res)=>{
    res.send("hi , i am root");
});

//users 
app.get("/users" ,(req,res) => {
    
})
app.listen(3000 , () => {
    console.log("server is listening to 3000");
})