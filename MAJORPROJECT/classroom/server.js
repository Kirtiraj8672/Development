//express
const express = require("express");
const app = express();

//requiring user routes 
const users = require("./routes/user.js") 
app.use("/users" , users);

//requiring post routes 
const posts = require("./routes/post.js") 
app.use("/posts" , posts);

app.get("/getcookies" , (req,res) => {
    res.cookie("greet" , "Hello");
    res.cookie("greet" , "Namaste");
    res.cookie("Madein" , "India");
    res.send("sent you some cookies");
})

app.get("/" , (req,res)=>{
    res.send("hi , i am root");
});


app.listen(3000 , () => {
    console.log("server is listening to 3000");
});