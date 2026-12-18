import React from 'react'
import {Home,FaceGrinning, IndianRupee, Phone, Smartphone, Wifi, Cpu} from "lucide-react"


const Lists = () => {
const fruits=["apple","mango","litchi","pears","guava","muskmeelon","avacado","kiwi"]
 const Studentname=["riya","priya","manavi","prisha","suhani"]
 const phones=[{
    name:"oppo",
    price:1200,
    network:"5g",
    storage:"64gb",
 },
{
  name:"vivo",
  price:1800,
 network:"4g",
 storage:"108gb",
} ,
{
  name:"iphone",
  price:64000,
  network:"5g",
  storage:"2tv",
}
]

  return (
    <div>
        <ul>
        {
            fruits.map((curr)=>(
              <li>
                {curr}
              </li>  
            ))
        }
        </ul>
        {
            Studentname.map((curr)=>(
            <h1>
                {curr}
            </h1>
            ))
        }
        {
          phones.map((curr)=>(
            <div className='m-4  border-2 h-46  bg-blue-400 rounded-2xl text-white w-50 text-center  '>
           <p className=''> <Smartphone/>{curr.name}</p>
           <p> <Wifi/> {curr.network}</p>
           <p> <IndianRupee/> {curr.price}</p>
           <p><Cpu/> {curr.storage}</p>
          
        </div>
          ))
        }
        <Home/>
        <FaceGrinning  className='text-blue-800'/>
    </div>
  )
}

export default Lists