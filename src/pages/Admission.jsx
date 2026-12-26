import React, { useState } from 'react'

const Admission = () => {
      const [fullname, setFullname] = useState("");
      const [dateofbirth, setdateofbirth] = useState("");
      const [gender, setgender] = useState("");
      const [category, setcategory] = useState("");
      const [aadhaar, setaadhaar] = useState("");
      const [mobilenumber, setmobilenumber] = useState("");
      const [email, setemail] = useState("");
      function onsubmitform(e) {
            e.preventDefault();
            console.log("fullname"+fullname , "dateofbirth"+dateofbirth, "gender"+gender, "category"+category
                  , "aadhaar"+aadhaar, "mobilenumber"+mobilenumber)
      }
      return (
            <div className='bg-white shadow-lg m-10 shadow-amber-100 rounded p-5 text-shadow-white'>
                  <h1 className='text-blue-500 m-3 text-4xl text-center font-bold'>Admission form</h1>
                  <form action="#" className='grid grid-cols-1 gap-3 sm:grid-cols-2' onSubmit={(e) => onsubmitform(e)}>
                        <div className='flex flex-col gap-2'>
                              <label htmlFor="Fullname">Fullname <span className='text-red-600'>*</span></label>
                              <input className='bg-white shadow rounded p-2 outline-none border-amber-100 border-2  ' type="text" placeholder='enter your name' value={fullname} onChange={(e) => setFullname(e.target.value)} />
                        </div>
                        <div className='flex flex-col gap-2' >
                              <label htmlFor="date of birth">date of birth <span className='text-red-600'>*</span></label>
                              <input className='bg-white shadow rounded p-2 outline-none border-amber-100 border-2  ' type="date" placeholder='enter your date of birth' value={dateofbirth} onChange={(e) => setdateofbirth(e.target.value)} />
                        </div>
                        <div className='flex flex-col gap-2'>
                              <label htmlFor="gender">Gender<span className='text-red-600'>*</span></label>
                              <select name="gender" className='bg-white shadow rounded p-2 outline-none border-amber-100 border-2  ' id="gender" value={gender} onChange={(e) => setgender(e.target.value)} >

                                    <option value="">select Gender</option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    <option value="other">other</option>

                              </select>
                        </div>
                        <div className='flex flex-col gap-2'>
                              <label htmlFor="category">category<span className='text-red-600'>*</span></label>
                              <select name="category" className='bg-white shadow rounded p-2 outline-none border-amber-100 border-2  ' id="category" value={category} onChange={(e) => setcategory(e.target.value)}>
                                    <option value="">select category</option>
                                    <option value="general">General</option>
                                    <option value="obc">OBC</option>
                                    <option value="sc">SC</option>
                                    <option value="st">ST</option>
                                    <option value="ews">EWS</option>
                              </select>
                        </div >
                        <div className='flex flex-col gap-2'>
                              <label htmlFor="aadhaar">Aadhaar Number<span className='text-red-600'>*</span></label>
                              <input type="text" className='bg-white shadow rounded p-2 outline-none border-amber-100 border-2 ' placeholder='Enter adhar number' value={dateofbirth} onChange={(e) => setaadhaar(e.target.value)} />
                        </div>
                        <div className='flex flex-col gap-2'>
                              <label htmlFor="mobile">Mobile No<span className='text-red-600'>*</span></label>
                              <input type="number" className='bg-white shadow rounded p-2 outline-none border-amber-100 border-2  ' placeholder='Enter mobile number' value={mobilenumber} onChange={(e) => setmobilenumber(e.target.value)} />
                        </div>
                        <div className='flex flex-col gap-2'>
                              <label htmlFor="email">Email<span className='text-red-600'>*</span></label>
                              <input type="text" className='bg-white shadow rounded p-2 outline-none border-amber-100 border-2  ' placeholder='Enter email' value={email} onChange={(e) => setemail(e.target.value)} />
                        </div>
                        <button type='submit' className='bg-blue-500 h-10 p-1 mt-4 w-full font-bold uppercase rounded'>submit</button>
                  </form>
            </div>
      )
}

export default Admission