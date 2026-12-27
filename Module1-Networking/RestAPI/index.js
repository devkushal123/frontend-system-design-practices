import express from "express";
// const express = require("express");
import bodyParser from "body-parser";

const app = express();
app.use(bodyParser.json());
app.all("/", (req, res) => {
    console.log("Request received:", req);
    console.log("response:", res);
    res.send("Hello World!");
})
const todos = [
    { id: 1, title: "Todo 1", completed: false },
    { id: 2, title: "Todo 2", completed: true }
];

// GET 
// /todos endpoint to return the list of todos
app.get("/todos", (req, res) => {
    res.json(todos);
});

// POST / CREATE 
// /todos endpoint to add a new todo
app.post("/todos", (req, res) => {
    const newTodo = req.body;
    todos.push(newTodo);
    res.status(201).json({
        newTodo,
        message: "Todo added successfully"
    });
});

// PUT / UPDATE
app.put("/todos/:id", (req, res)=>{
    const updateTodoData = req.body;
    const todoId = parseInt(req.params.id);
    const todoIndex = todos.findIndex((todo)=> parseInt(todo.id) === todoId);
    if(todoIndex !== -1){
        todos[todoIndex] = {id: todoId, ...updateTodoData};
        res.json({
            message: "Todo updated successfully",
            todos
        });
    } else {
        res.status(404).json({
            message: "Todo not found"
        });
    }
})


// Delete
app.delete("/todos/:id", (req, res)=>{
    const todoId = parseInt(req.params.id);
    const todoIndex = todos.findIndex((todo)=> parseInt(todo.id) === todoId);
    if(todoIndex !== -1){
        todos.splice(todoIndex, 1);
        res.json({
            message: "Todo deleted successfully",
            todos
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});