const express = require('express')

const app = express();
app.get('/',(req,res)=>{
    res.send("Hello world !")
})
app.get('/home',(req,res)=>{
    res.send("This is Home Page")
})

app.get('/about',(req,res)=>{
    res.send("This is About Page")
})
console.log("Server is running on port 3000");

app.listen(3000);