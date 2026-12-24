//express
const express = require("express");
const app = express();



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
