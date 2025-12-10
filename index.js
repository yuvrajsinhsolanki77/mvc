const express = require("express");
const {route} = require("./routes/Routes")
const {db} = require("./config/database")
const {user}  = require("./models/userSchema")
const cookie = require("cookie-parser")
const session = require("express-session")
const passport = require("passport")
const {LocalAuth} = require("./middleware/LocalAuth")

const port = 8090;

const app = express();

app.set("view engine", "ejs")
app.use(express.static(__dirname+"/public"))
app.use(express.urlencoded())
app.use(cookie());
app.use(
  session({
    secret: 'mysecretkey',
    resave: false,
    saveUninitialized: false
  })
);
LocalAuth(passport);
app.use(passport.initialize())
app.use(passport.session())

app.use("/",route);


app.listen(port, (err)=>{
    if(err)
    {
        console.log("Server is not started...");
        return false;
    }
    console.log("Server started on port:", port);
    console.log(`http://localhost:${port}`)
})