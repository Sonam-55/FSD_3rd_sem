const express = require('express'); 
const mongoose = require('mongoose'); 
 
const app = express(); 
 
app.use(express.json()); 
app.use(express.static('public')); 
 
// MongoDB se connect 
mongoose 
    .connect('mongodb://localhost:27017/studentDB') 
    .then(() => console.log('MongoDB connected')) 
    .catch((err) => console.log('MongoDB error:', err.message)); 
 
// Student ka schema aur model 
const studentSchema = new mongoose.Schema({ 
    name: String, 
    age: Number, 
    course: String 
}); 
 
const Student = mongoose.model('Student', studentSchema, 'students'); 
 
//  (GET) 
app.get('/students', async (req, res) => { 
25 
 
    try { 
        const students = await Student.find(); 
        res.json(students); 
    } catch (err) { 
        res.status(500).json({ message: err.message }); 
    } 
}); 
 
//  (GET by ID) 
app.get('/students/:id', async (req, res) => { 
    try { 
        const student = await Student.findById(req.params.id); 
 
        if (!student) { 
            return res.status(404).json({ message: 'Student not found' }); 
        } 
 
        res.json(student); 
    } catch (err) { 
        res.status(400).json({ message: 'Invalid id' }); 
    } 
}); 
 
 (POST) 
app.post('/students', async (req, res) => { 
    try { 
        const student = await Student.create(req.body); 
        res.status(201).json(student); 
    } catch (err) { 
        res.status(400).json({ message: err.message }); 
    } 
});