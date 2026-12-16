import React from 'react'
import { Button } from './Button';

    export const Profile = (props) => {
    return(
   <div>
     <h1 className='text-red-400 ml-4 border-[3px] w-[170px] p-2 left-1 rounded-2xl pl-7 '>my profile:prisha</h1>
    <h2>name:{props.name}</h2>
  <h2 className='text-blue-600 border-[2px] w-[150px] rounded '>Age:{props.Age}</h2>
  <h2>city:{props.city}</h2>
   <Button title={"hlo world"} 
   buttonStyle={"text-white bg-[#31e88a]"}
   
   />
   </div>
      );
}

export default Profile