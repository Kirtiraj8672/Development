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
    res.send("get for show usersid ");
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

//Index - posts 
app.get("/posts" ,(req,res) => {
    res.send("get for post");
});

//Show - posts
app.get("/posts/:id" ,(req,res) => {
    res.send("get for show posts id");
});

//Show - posts 
app.post("/posts" ,(req,res) => {
    res.send("POST for posts");
});

//delete - posts 
app.delete("/posts/:id", (req,res) => {
    res.send("delete for postsid ")
});


app.listen(3000 , () => {
    console.log("server is listening to 3000");
})