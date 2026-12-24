//express
const express = require("express");
const app = express();


app.get("/" , (req,res)=>{
    res.send("hi , i am root");
});

//Index - users 
app.get("/users" ,(req,res) => {
    res.send("get for users");
});

//Show - users 
app.get("/users/:id" ,(req,res) => {
    res.send("get for show users");
});

//Show - users 
app.post("/users" ,(req,res) => {
    res.send("POST for users");
});

//delete - users 
app.delete("/users/:id", (req,res) => {
    res.send("delete for userid ")
});

//posts

//Index - users 
app.get("/posts" ,(req,res) => {
    res.send("get for post");
});

//Show - users 
app.get("/posts/:id" ,(req,res) => {
    res.send("get for show users");
});

//Show - users 
app.post("/users" ,(req,res) => {
    res.send("POST for users");
});

//delete - post 
app.delete("/post/:id", (req,res) => {
    res.send("delete for postid ")
});


app.listen(3000 , () => {
    console.log("server is listening to 3000");
})