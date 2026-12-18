import React from 'react'
const price=19
function Applydiscont(){
return(
    <h2>discount is apply</h2>
)
}

const Amount = () => {
    if(price>=1000){
        return(
      <Applydiscont/>
        )
    }
  return (
    <div>amount is less than 1000</div>
  )
}

export default Amount