import React from 'react'
const Studentmarks=70
    function First(){
        return(
            <h1>congratulation you are first</h1>
        )
    }
    function Second(){
        return(
            <h2>you are second</h2>
        )
    }
    function Third(){
        return(
            <h3>you are third</h3>
        )
    }
   function Fail(){
    return(
        <h1>fail</h1>
    )
   }
   
const Conditional = () => {
if (Studentmarks>=60){
    return (
        <First/>
    )
}
if (Studentmarks>=50 && Studentmarks<60){
    return(
        <Second/>
    )
}
if (Studentmarks>=40 && Studentmarks<50){
    return(
        <Third/>
    )
}

  return (
    <div>
 <Fail/>
    </div>
  )
}

export default Conditional