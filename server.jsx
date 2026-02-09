const express=require("express");
const mongoose=require("mongoose");
const cors=require("cors");
const app=express();//create express application for app
app.use(cors());
app.use(express.json());//express is the middleware 


//db connection
mongoose.connect("mongodb://localhost:27017/vcetstudents")
.then(()=> console.log("MongoDB Connected"))// here 'then' is similar to the try (like if else method)
.catch(err=> console.log(err))
const Studentschema=new mongoose.Schema({
    name:String,
    course:String

}) ;

const Student= mongoose.model("Student",Studentschema);//trianing the database with the schema
app.post("/add", async (req, res) => {
    try {
        const student = new Student(req.body);
        const saved = await student.save();
        console.log('Student saved:', saved);
        res.status(201).send("Student added");
    } catch (err) {
        console.error('POST /add error:', err);
        res.status(500).json({ error: 'Failed to add student' });
    }
});

app.get("/students", async (req, res) => {
    try {
        const data = await Student.find();
        res.json(data);
    } catch (err) {
        console.error('GET /students error:', err);
        res.status(500).json({ error: 'Failed to fetch students' });
    }
});

//delete
app.delete("/delete/:id",async(req,res)=>{
    await Student.findByIdAndDelete(req.params.id);
    res.send("student deleted");
});

//server start
app.listen(5000,()=>{
    console.log("backend is running on port 5000");
});

//run using this command in terminal npx nodemon server.jsx