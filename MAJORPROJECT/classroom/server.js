//express
const express = require("express");
const app = express();

//using cookies parser 
const cookieParser = require("cookie-parser");
app.use(cookieParser("secretcode")); //this "secret code help to verify cookie signature"

//requiring user routes 
const users = require("./routes/user.js") 
app.use("/users" , users);

//requiring post routes 
const posts = require("./routes/post.js") 
app.use("/posts" , posts);

const sessionOptions={
    secret : "mysupersecretstring",
    resave: false,
    saveUninitialized: true       
};

//express session 
const session = require("express-session");
app.use(session(sessionOptions));



//session storing and using 
app.get("/register" , (req,res) => {
    let{name = "anonymous"} = req.query;
    req.session.name = name;
    res.redirect("/hello");
    console.log(req.session.name);
    res.send(name);
});

app.get("/hello" ,(req,res) => {
    res.send(`hello ${req.session.name}`);
})


app.get("/reqcount" ,(req,res) => {
    if(req.session.count){
        req.session.count++;

    } else {
        req.session.count = 1;
    }
    
    res.send(`you sent a request ${req.session.count} times`);
});

//test route  (Session)
app.get("/test" , (req,res) => {
    res.send("test successful!!!!");
});





//signed cookie 
app.get("/getsignedcookie",(req,res) => {
    res.cookie("Made-In" , "Indian",{signed : true});
    res.send("signed cookie send ");
});

//this route will be used to verify signed cookie
app.get("/verify" , (req,res) =>{
    console.log(req.signedCookies);
    res.send("verified");
});

app.get("/getcookies" , (req,res) => {
    res.cookie("greet" , "Namaste");
    res.cookie("Madein" , "India");
    res.send("sent you some cookies");
})

//sample of checking a cookie added via browser 
app.get("/greet" , (req,res) => {
    let {name = "anonymous" }= req.cookies;
    res.send(`hi ${name}`);
})


app.get("/" , (req,res)=>{
    console.dir(req.cookies);
    res.send("hi , i am root");
});


app.listen(3000 , () => {
    console.log("server is listening to 3000");
});