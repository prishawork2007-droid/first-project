import React from 'react'
const personage=9
function Adult(){
    return(
        <h1>man is adult</h1>
    )
}
function Child(){
    return(
        <h2>man is minor</h2>
    )
}

const Age = () => {
    if(personage>=20 ){
        return(
            <Adult/>
        )
    }
    if(personage<=19){
        return(
            <Child/>
        )
    }
  return (
    <div>not found</div>
  )
}

export default Age