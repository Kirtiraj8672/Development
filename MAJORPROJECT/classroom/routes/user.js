//express
const express = require("express");
const router = express.Router();



//Index - users 
router.get("/users" ,(req,res) => {
    res.send("get for users");
});

//Show - users 
router.get("/users/:id" ,(req,res) => {
    res.send("get for show usersid ");
});

//Show - users 
router.post("/users" ,(req,res) => {
    res.send("POST for users");
});

//delete - users 
router.delete("/users/:id", (req,res) => {
    res.send("delete for userid ")
});

module.exports = router;
