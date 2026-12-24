//express
const express = require("express");
const app = express();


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
