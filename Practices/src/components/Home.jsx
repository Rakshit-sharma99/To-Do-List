import React from 'react'
import {useState} from 'react'
import './Home.css'
const Home = () => {

    const [task, setTask] = useState("")
    const [tasks, setTasks] = useState([])
  
    const addTask=() =>{
      if(task==="")return
      setTasks([...tasks, task])
      setTask("")
    }

    const deleteTask = (index) => {
      setTasks(tasks.filter((t, i) => i !== index))
    }
    return (

    
    <div className="home">
    <input type="text" className="task" value={task} onChange={(e) => setTask(e.target.value) } />
      <button className="add" onClick={addTask}>Add task</button>
        <div className="tasks">
        <ul>
          {tasks.map((t, index) => (
            <li key={index}>
              {t}
              <button className="delete" onClick={()=>deleteTask(index)}>Delete</button>
            </li>
          ))}
        </ul>


           
        </div>
    </div>
  )
}

export default Home
