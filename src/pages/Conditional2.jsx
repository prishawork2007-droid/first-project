import React from 'react'
const time=25
function Morning(){
    return(
        <h1>good morning guys</h1>
    )
}
function Evening(){
    return(
        <h1>good evening guys</h1>
    )
}
function Night(){
    return(
        <h1>good night</h1>
    )
} 

const Conditional2 = () => {
    if (time>=6 && time<=12 ){
  return(
    <Morning/>
  )
    }
    if (time>=12 && time<19){
        return(
            <Evening/>
        )
    }
    if(time>=19 && time<24){
        return(
            <Night/>
        )
    } 
  return (
    <div>
        invalid time
    </div>
  )
}

export default Conditional2