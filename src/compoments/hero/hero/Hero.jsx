import React from 'react'
import {useState } from 'react'

const task=[
    {id:1,title:"hello"},
      {id:2,title:"GPM"},
         {id:3,title:"blue"},
            {id:4,title:"pink"},
]
const Hero = ({title}) => {
const[Count,setCount] = useState(0);
  return (
    <div>
        <ul>
            {task.map((task)=>(
               <li key = {task.id}>{task.title}</li>
            ))}
        </ul>
     <h1>{title}</h1>
     <h1>{Count}</h1>
     <button onClick={()=>setCount(Count+1)}>addition</button>
    </div>
  )
}

export default Hero
