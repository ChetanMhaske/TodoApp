import { useEffect, useState } from "react"
import axios from 'axios'
import './App.css'
const App = () => {


  const [todos,setTodos] = useState([]);
  const [task,setTask] = useState("");
  
  useEffect(()=>{
    async function fetchData(){
      try{
        const res = await axios.get("http://localhost:3000/todo") 
  
        setTodos(res.data.data)
      }catch(e){
        alert("Failed to get TODO's: \n" + e.message);
      }
    }

    fetchData()
  },[/*todos/**/])

  function addTodo(e){
    e.preventDefault();
    if(task.trim() === ""){
      return alert("Todo must be non empty String")
    }

    try{
      axios.post("http://localhost:3000/todo",{
        task:task,
        completed: false
      }).then(res => {
        // either add todos in useEffect dependency array which will cause to infinite get requests to server
        // OR this one:-->
        setTodos(res.data.data);
        setTask("");
      })
    }catch(e){
      alert("Failed to add New TODO: \n" + e.message);
    }
  }


  function toggleStatus(id,completed){
    try{
      axios.patch(`http://localhost:3000/todo/toggle-completed/${id}`,{
        completed: !completed
      })
  
      setTodos(prev => 
        prev.map(currentTodo => {
          if(currentTodo.id === id){
            return {...currentTodo,completed:!completed}
          }else{
            return currentTodo;
          }
        })
      )
    }catch(e){
      alert("Failed to toggle: \n" + e.message);
    }
  }

  async function editTodo(id,task){
    const newTask = prompt("Enter new Todo",task)

    if(newTask === null) return;
    if(!newTask.trim()){
      return alert("Enter valid todo...")
    }
    try{
      await axios.put(`http://localhost:3000/todo/${id}`,{
        task:newTask.trim(),
      })

      setTodos(prev =>
        prev.map(currentTodo => {
        if(currentTodo.id===id){
          return {...currentTodo,task:newTask.trim()}
        }else{
          return currentTodo;
        }
      }));

    }catch(e){
      alert("Failed to update Todo: \n" + e.message);
    }
  }
  
  async function deleteTodo(id) {
    try{
      await axios.delete(`http://localhost:3000/todo/${id}`)
      setTodos(prevTodo => prevTodo.filter(item => item.id !== id))
    }catch(e){
      alert("Failed to delete Todo: \n",e.message);
    }
  }


  return (
    <div className="main">
      <h1>Todo App</h1>
      <form onSubmit={addTodo}>
        <input type="text" placeholder="Enter Todo" value={task} onChange={(e)=>setTask(e.target.value)} name="" id="" />
        <button type="Submit">Add Todo</button>
      </form>

      {
        todos.map(todo => 
          <div key={todo.id}>
            <input type="checkbox" checked={todo.completed} onChange={()=>toggleStatus(todo.id,todo.completed)}/>
            <span style={{
              textDecoration: todo.completed ? "line-through":"none",
              marginRight:"20px"
            }}>{todo.task}</span>
             <button onClick={()=>editTodo(todo.id,todo.task)}>Edit</button>
             <button onClick={()=>deleteTodo(todo.id)}>Delete</button>
          </div>
        )
      }
    </div>
  )
}

export default App