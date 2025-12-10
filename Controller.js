const { user } = require("../models/userSchema")


const create = async (req,res)=>{

    let data = req.body;
    let result =  await user.create(data);
    res.cookie("logged",result.id).send(result);
    
}

const Home = async(req,res)=>{
    let data = await user.find()
    res.send(data);
}

const update = async (req,res)=>{
    let {id} = req.params;
    let data = req.body; 

    await user.findByIdAndUpdate(id,data)
    res.send("Updated Successfully")
}

const remove = async(req,res) => 
{
    let {id} = req.params;
    await user.findByIdAndDelete(id);
    res.send("Data Deleted Succesfully...")
}

const index = (req,res) =>{
    res
    .render("index")
}

const signup = (req,res) => {
    res.render("signup")
}

const getLogin = (req,res)=>{
    res.render("login")
}


// const login = async(req,res) =>{
//     let {email, password} = req.body;

//     let result = await user.findOne({email:email})

//     if(!result)
//     {
//         return res.send("Invalid Email ID")
//     }
//     if(result.password != password)
//     {
//         return res.send("Wrong Password");
//     }

//     return res.send("Logged In Successfull")
// }


const local = (req,res)=>{
    res.send("Logged in using passport local")
}

const profile = (req,res)=>{
    res.send(req.user)
}

const Logout = (req,res)=>{
    req.logOut((err)=>{
        if(err)
        {
            console.log(err);
        }
        else{
           res.redirect("/login");
        }
    })
}

module.exports = {
        create
        , Home
        ,update
        ,remove
        ,signup
        ,index,
        local,
        profile,
        Logout,
        getLogin}