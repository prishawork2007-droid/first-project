import React from 'react'
// name,subject,gender,photo,schoolname,joining date
function Teachercard ({name,subject,gender,photo,schoolname,joiningdate}){
  return (
 
    <div className=' h-[400px] overflow-hidden w-[400px] shadow-lg border-3  ml-8 pl-6 border-dashed'>
        <h2 className=' bg-amber-700' font-bold  >schoolname:{schoolname}</h2>
                <h2 >photo: <img src={photo} alt="" srcset="" className='h-[150px]' /></h2>
        <h2 className=''>name:{name}</h2>
        <h2>subject:{subject}</h2>
        <h2>gender:{gender}</h2>
    
        
        <h2>joiningdate:{joiningdate}</h2>
    </div>
  );
}

export default Teachercard