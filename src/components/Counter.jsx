import React from 'react'
import { useState } from 'react'
import { Button } from './Button'

const Counter = () => {
    const [count,setCount]=useState(7)
    const name="priyal"
    function increase(){
        
        if (count<20 && count>=1){
        setCount(count+1)
        }
        else(
            alert("not allowed")
        )
    }
    function decrease(){
        if (count>1){
        setCount(count-1)
    } 
    else(
        alert("no allow")
    )
    }
    function increase5(){
        if( count<20 && count>=1){
        setCount(count+5)
    }
    else(
        alert("no allow")
    )
}
  return (
    <div className='m-10'>
      <h1> {count}</h1>
      <p>{name}</p>
      
      <Button title="increase value" buttonClick={increase}/>
        <Button title="decrease value" buttonClick={decrease}/>
            <Button title="increase 5" buttonClick={increase5}/>

    </div>
  )
}

export default Counter