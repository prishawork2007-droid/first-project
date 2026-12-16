import React from 'react'

const ReactEvent = () => {
    function productbuy() {
   alert("buy now")
    }
    function productcart(a){
      alert(a)
    }
    function printinconsole(toy){        
      console.log(toy)
    }
    function printpassword(pass){
      console.log(pass)
    }
  return (
    <div>
     <button className='border-1 text-white text-2xl text-shadow-blue-500 bg-pink-400' onClick={productbuy}>
        buy now
     </button>   
     <button className='border-1 ml-6 text-2xl text-white text-shadow-blue-700 pl-3 pr-2 mt-2 bg-pink-500' onClick={()=>productcart("added in cart")}  >
     add to cart
      </button> 
      <input type="text"  placeholder='shops item' className='border-2 text-3xl text-white mt-2  mr-3 pr-2 pl-2 bg-blue-700' onChange={(e)=>printinconsole(e.target.value)}/>
      <input type="password" placeholder='enter your password' className='border-2 text-2xl text-white mt-2 mr-3 pr-2 bg-blue-400' onChange={(e)=>printpassword(e.target.value)} />
    </div>
  )
}

export default ReactEvent