import React from 'react'
import { Button } from './Button';

function Productcard({name,price, image}){
  return (
    <div className="h-[250px] overflow-hidden w-[200px] bg-gray-100 shadow-lg items-center justify-center rounded-md hover:bg-gray-200  mb-20 ">
<img className='h-[150px] w-[100%] ' src={image} alt="" />
<div className='bg-white h-[100px] pl-2'>
<h2 className='font-bold text-xl capitalize '>{name}</h2>
<div className='flex justify-between items-end mt-7  '>
<p>price <br />₹{price} </p>
<Button title="add to cart" buttonStyle={"text-white bg-[#5e558a] capitalize text-xs "} /> 
    </div>
    </div>
    </div>
  );
}

export default Productcard