const express = require('express');
const app = express();
const port = 3000;
app.use(express.json());

const users = [
    {id: 1, username: "arfa", email: "arfa@gmail.com", number: "1234567890", password: "password123"},
    {id: 2, username: "benis", email: "benish@gmail.com", number: "0987654321", password: "mypassword"},
    {id: 3, username: "nadia", email: "nadia@gmail.com" , number: "1122334455", password: "securepass"},    
    {id: 4, username: "hira", email: "hira@gmail.com", number: "1234567890", password: "password123"},
    {id: 5, username: "noora", email: "noora@gmail.com", number: "1234567890", password: "password123"},
    {id: 6, username: "nazish", email: "nazish@gmail.com", number: "1234567890", password: "password123"},
]

//registration
app.post("/registration", (req,res)=> {
    const {username, email, number,password} = req.body;
    console.log(username, email, number,password);
    res.status(200).json({
        success: true,
        message: "User registered successfully"
    })
})

//login
app.post("/login", (req,res)=> {
    const {email, password} = req.body;
    console.log( email, password);
    res.status(200).json({
        success: true,
        message: "User logged in successfully"
    })
})

//logout
app.post("/logout", (req,res)=> {
    res.status(200).json({
        success: true,
        message: "User logged out successfully"
    })
})     

//reset password
app.post("/reset-password", (req,res)=> {
    const {newpass} = req.body;
    console.log("your new password is:", newpass); 
    res.status(200).json({
        success: true,
        message: "Password reset link sent to email"
    })
})

//get users
app.get("/users", (req,res)=>{
    console.log(users);
    res.status(200).json({
        status: true,
        message: "geeting users successfully"
    })
})




app.listen(port, () => {
  console.log(` api running on port ${port}`);
});
