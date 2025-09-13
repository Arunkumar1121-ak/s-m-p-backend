const express = require ("express");
const cors = require("cors");
const mongoose = require("mongoose");
const  app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/todo").then(()=>{
    console.log("DB connected...")}).catch(()=>{
        console.log("DB connection failed...");
    })


    const Fruit = mongoose.model("ruit",{name:String},"fruit")
    


app.get("/fruitlist",(req,res)=>{

    Fruit.find().then((retdata )=>{
        res.send(retdata);

    })

    
})
app.post("/addfruit",(req,res)=>{
var newfruit = req.body.newfruit
const newFruit = new Fruit(
    {
        name:newfruit
    }
)
    newFruit.save().then(()=>{
        console.log("Fruit added...");
    })
})

app.listen(3000,()=>{
    console.log("Server strated...");
});