import express from "express"
import cors from "cors"
const app = express()

const PORT = 3000

app.use(express.json());
app.use(cors({
    origin:"http://localhost:5173" // giving access to my react project
}))

app.listen(PORT,()=>{
    console.log(`Server is live on port: ${PORT}`)
})

const todos = [
  {id: 100, task: "todo1", completed: true},
  {id: 101, task: "todo2", completed: false},
  {id: 102, task: "todo3", completed: false},
  {id: 103, task: "todo4", completed: false},
]

// Implement the below routes

// get all todos
app.get("/todo",(req,res)=>{
    res.status(200).json({
        data:todos,
        message:"Todos fetched Successfully..."
    });
})


// create a todo
app.post('/todo',(req,res)=>{
    console.log("Before",todos)

    const {id,task,completed=false} = req.body
    
    // 1. Validate required fields
    if (!task || typeof task !== 'string' || task.trim() === "") {
        return res.status(400).json({ error: "Task is required and must be a non-empty string" });
    }    
    if(typeof completed !== "boolean"){
        return res.status(400).json({
            message: "Completed must be a boolean"
        })
    }


    const newTodo = {
        id: todos.length > 0 
        ? Math.max(...todos.map(item=>item.id)) + 1 
        : 100,
        task:task.trim(),
        completed
    }
    todos.push(newTodo)

    console.log("After",todos);
    res.status(201).json({
        data:newTodo,
        message:"New Todo added successfully",
    });
})


// toggle completed
app.patch('/todo/toggle-completed/:id',(req,res)=>{
    const id = Number(req.params.id)
    console.log("Before",todos);

    if(Number.isNaN(id)){
        return res.status(400).json({
            message:"Todo ID Must be a number"
        })
    }


    const {completed} = req.body;


    // 1. Validate required fields
    if(typeof completed !== "boolean"){
        return res.status(400).json({
            message: "Completed must be a boolean"
        })
    }

    const index = todos.findIndex(todos => todos.id == id)
    
    // Validation
    if(index === -1){
        return res.status(404).json({error:"Movie Not Found"})
    }

    if(completed !== undefined) todos[index].completed = completed; 

    console.log("After",todos);
    res.status(200).json({
        data:todos,
        message:"Todo details toggled or partially updated..."
    });
})



// edit todo
app.put('/todo/:id',(req,res)=>{
    const id = Number(req.params.id)
    console.log("Before",todos);


    if(Number.isNaN(id)){
        res.status(400).json({
            message: "Todo ID Must be a number"
        })
    }


    const {task,completed = false} = req.body;
    

    // 1. Validate required fields
    if (!task || typeof task !== 'string' || task.trim() === "") {
        return res.status(400).json({ error: "Task is required and must be a non-empty string" });
    }    
    if(typeof completed !== "boolean"){
        return res.status(400).json({
            message: "Completed must be a boolean"
        })
    }


    const obj = {
        id:Number(id),task,completed
    }
    const index = todos.findIndex(item => item.id == id)
    
    // Validation
    if(index === -1){
        return res.status(404).json({error:"Movie Not Found"})
    }
    todos[index] = obj;
    console.log("After",todos);
    res.status(200).json({
        data:todos,
        message:"Whole todo updated successfully..."
    });
})


// delete todo
app.delete('/todo/:id',(req,res)=>{
    const id = Number(req.params.id)
    console.log("Before",todos)

    if(Number.isNaN(id)){
        res.status(400).json({
            message:"Todo ID must be a number"
        })
    }

    const index = todos.findIndex(item => item.id == id)
    
    // Validation
    if(index === -1){
        res.status(404).json({
            message:"Todo not found"
        })
    }
    todos.splice(index,1);
    
    
    console.log("After",todos);
    res.status(200).json({
        data:todos,
        message:"Todo deleted successfully..."
    });
})