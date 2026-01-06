const express = require('express');
const path = require('path');
const PORT = 3057;
const {con} = require('./database/db.js');
const dotenv = require('dotenv').config;
const cookieParser = require('cookie-parser');
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET;


// @ Init the express
const app = express();

app.use(cookieParser());
app.use(express.urlencoded({extended:false}))

//@ Set the View engine ejs
app.set('view engine','ejs');


//@ Locate the static files where its located
app.use(express.static(path.join(__dirname,"public")));


// @ Make the express to use the json data
app.use(express.json());


//@ Give the path where the view are present
app.set("views",path.join(__dirname,"public","views"));


//@ Make the server listen using your port
app.listen(PORT,()=>{   
    console.log("Server running on the port ",PORT);
});

let userId=0;
app.get("/",(req,res)=>{
    res.redirect("/index");
})


app.get("/about",(req,res)=>{
    res.render("about");
})


app.get("/contact",(req,res)=>{
    res.render("contact");
})


app.get("/login",(req,res)=>{
    res.render("login");
   
})

app.get("/logout",(req,res)=>{
    res.clearCookie("JWTToken");
    res.redirect("/login");
})


app.get("/history", verifyJWT, (req, res) => {
    con.query(
        "SELECT recipeName, searchedAt FROM user_searches WHERE userId = ?",
        [req.user.id],
        (err, result) => {
            if (err) return res.send("DB error");
            res.render("history", { history: result });
        }
    );
});


app.get("/signup",(req,res)=>{
    res.render("signup");
})




app.post('/signup', (req, res) => {
    const {name,email,password,confirmPassword} = req.body;
    const checkQuery = "SELECT * FROM users WHERE email = ?";
    const insertQuery = "INSERT INTO users (userName, email, password) VALUES (?, ?, ?)";

    con.query(checkQuery, [email], (err, result) => {
        if (err) 
            return res.json({ status: 0 });

        if (result.length > 0) {
            res.write("User already exist");
            res.end();
        }
        else{
            con.query(insertQuery, [name, email, password], (err) => {
                if (err) 
                    return res.json({ status: 0 });

                res.redirect("/login")
            });
        }

    });
});



app.post('/login', (req, res) => {
    const { email, password } = req.body;

    const query = "SELECT * FROM users WHERE email = ? AND password = ?";
    con.query(query, [email, password], (err, result) => {
        if (err) return res.send("DB error");

        if (result.length === 0) {
            return res.send("Invalid user");
        }

        const user = result[0];
        
    
        console.log("UserId",userId);

        const token = jwt.sign(
            { id: user.userId, email: user.email }, 
            JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.cookie("JWTToken", token, {
            httpOnly: true
        });

        res.redirect("/index");
    });
});

function verifyJWT(req,res,next){
    const jwtToken = req.cookies.JWTToken;
    console.log(jwtToken)
    if(!jwtToken){
        return res.redirect("/login");
    }
    else{
        try{
            const decoded = jwt.verify(jwtToken,JWT_SECRET);
            req.user = decoded;
            next();
        }catch(e){
            return res.redirect("/login");
        }
    }
}


app.post("/insertUserSearches", verifyJWT, (req, res) => {
    const { recipeName } = req.body;
    const userId = req.user.id; 
    console.log("Inserting search for user:", userId, recipeName);

    con.query(
        "INSERT INTO user_searches(userId, recipeName) VALUES (?, ?)",
        [userId, recipeName],
        (err, result) => {
            if (err) {
                console.error(err);
                return res.json({ status: 0 });
            }
            res.json({ status: 1 });
        }
    );
});

app.get("/index",verifyJWT,(req,res)=>{
    res.render("index",{userId});
})
