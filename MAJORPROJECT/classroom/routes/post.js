//express
const express = require("express");
const router = express.Router();

//posts

//Index - posts 
router.get("/posts" ,(req,res) => {
    res.send("get for post");
});

//Show - posts
router.get("/posts/:id" ,(req,res) => {
    res.send("get for show posts id");
});

//Show - posts 
router.post("/posts" ,(req,res) => {
    res.send("POST for posts");
});

//delete - posts 
router.delete("/posts/:id", (req,res) => {
    res.send("delete for postsid ")
});

module.exports = router;
