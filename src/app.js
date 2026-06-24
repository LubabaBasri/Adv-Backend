// // server ko create karna 

// const express = require("express");

// const app = express();

// app.use(express.json())

// const notes = []

// app.post('/notes', (req, res) => {
//     notes.push(req.body)

//     res.status(201).json({
//         message: "note created successfully"
//     })
// })

// app.get('/notes/:index', (req, res) => {

//     const index = req.params.index
//     const description = req.body.description

//     notes[index].description = description

//     res.status(200).json({
//         message: "notes fetched successfully",
//         notes: notes
//     })
// })

// module.exports = app



///////////////////////////////////////////////////////////////////////////////////////

// const express = require("express");
// const Note = require("./models/node.module");

// const app = express();
// app.use(express.json())  // middleware

/*
POST /notes => Create a note
GET /notes => Get all notes
GET /notes/:id => Get a single note
PATCH /notes/:id => Update a note
DELETE /notes/:id => Delete a note
*/

// app.post("/notes",async (req, res) =>{
//     const data = req.body 
//     nodeModel.create({
//         title: data.title,
//         description: data.description
//     })

//     res.status(201).json({
//         message: "note created successfully"
//     })
// })

// module.exports = app



// app.post("/notes", async (req, res) => {

// })

// app.get('/notes', async (req, res) => {
//     const notes = await noteModel.findOne({
//         title: "test_title" 
//     })

//     /*
//     find => [{}, {}] or []
//     findOne => {} or null
//     */


//     res.status(200).json({
//         message: "Notes fetched successfully",
//         notes: notes
//     })
// })


// app.delete("/notes?:id", async (req, res) => {
//     const id = req.params.id
//     await nodeModel.findOneAnddelete({
//         _id: id
//     })

//     res.status(200).json({
//         message: "Note deleted successfully",
//     })
// })

// app.patch("/notes", async (req, res)=>{

//     const id = req.params.id
//     const {description} = req.body

//     await Note.findOneAndUpdate({
//         _id: id
//     }, {
//         description: description
//     })

//     res.status(200).json({
//         message: "Note updated successfully",
//     })
// })



const express = require("express");

const app = express();

module.exports = app