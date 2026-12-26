import React from 'react'
import { Button } from '../components/Button'
const Studentlist = () => {
    const Students=[{
        name:"kanchan",
        age:25
    },
    {
        name:"priya",
        age:22
    },
{
    name:"munwara",
    age:51,
},
{
    name:"fariyal",
    age:28,
}
]
  return (
    
    <div>
        {
        Students.map((curr)=>( 
        <div className='border-4 m-4 p-2 rounded-3xl bg-pink-500 text-sky-300 shadow-lg shadow-purple-500 '>
      <p>{curr.name}</p>
      <p>{curr.age}</p>
      <Button title="delete"/>
        </div>         
  ))
        }
    </div>
  )
}

export default Studentlist