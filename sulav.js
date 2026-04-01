const express =require("express");


const app=express();

app.get('/',(req,res)=>{
    res.json({ message: "this is my server"})
})


app.listen(9000,()=>{
    console.log("server running at 9000")
})