import React, { useState } from 'react'
import { Button } from './Button'
const Todo = () => {
    const [todolist,settolist]=useState([]);
    const [todos,settodos]=useState("")    
    function Addtask(){
      if (todos===""){
        alert("please enter a task");
        return;
      }
    settolist (prev=>[...prev,todos]);
    settodos("")

    }
  return (
    <div>
        <div>
        <input type="text"  placeholder='add task' value={todos} onChange={(e)=>settodos(e.target.value)}/>
        <Button title={"add task"} buttonClick={Addtask} />
        
        {
         todolist.length>0 && todolist.map((curr,index)=>(
        
          <div key={index} className='m-4 border-1 flex text-sky-400 rounded-2xl p-2 items-center gap-2'>
             <input type="checkbox" />
            <p>{curr}</p>
           
          </div>
          ))
        }
        </div>
        
    </div>
  )
}

export default Todo