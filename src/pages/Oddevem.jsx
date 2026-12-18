import React from 'react'
const no='008'
function Even(){
 return(
    <h1>Even number</h1>
 )
}
function Odd(){
    return(
    <h1>odd number</h1>
    )
}
const Oddeven = () => {
    if(no%2===0){
        return(
            <Even/>
        )
    }
    if(no%2!==0){
        return(
            <Odd/>
        )
    } 
  return (
    <div>not found

    </div>
  )
}

export default Oddeven