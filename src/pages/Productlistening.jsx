import React from 'react'
import { Jacket, Shirt} from 'lucide-react'
const Productlistening = () => {
const dresses=[{
    name:"top",
    price:2000,
    color:"red",
},
{
name:"socks",
price:300,
color:"blue",
},
{
    name:"shoes",
    price:500,
    color:"pink",
},
{
    name:"bracelet",
    price:600,
color:"purple",
},
{
    name:"ring",
    price:20000,
    color:"white",
},
]

  return (
    
    <div>
        {
     dresses.map((curr)=>(
        <div className='m-4 border-4 border-blue-800 ' style={{background:curr.color}}>
     <p className='' > <Jacket/>{curr.name}</p>
     <p>{curr.price}</p>
     <p>{curr.color}</p>
     
     </div>
     ))
    }
    <Shirt/>
    </div>

  )
}
export default Productlistening