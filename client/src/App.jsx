import { useEffect, useState } from "react"
import axios from 'axios'
import './App.css'
const App = () => {


  const [todos,setTodos] = useState([]);
  const [task,setTask] = useState("");
  
  useEffect(()=>{
    async function fetchData(){
      const res = await axios.get("http://localhost:3000/todo") 
      console.log(res.data.data);

      setTodos(res.data.data)
    }

    fetchData()
  },[])

  function addTodo(){
    console.log(todos)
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
            <input type="checkbox" checked={todo.completed}/>
            <span style={{
              textDecoration: todo.completed ? "line-through":"none",
              marginRight:"20px"
            }}>{todo.task}</span>
             <button>Edit</button>
             <button>Delete</button>
          </div>
        )
      }
    </div>
  )
}

export default App