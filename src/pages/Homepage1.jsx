import React from 'react'
import { Profiler } from 'react';
import eetha from "../assets/song.mp3"
const Homepage1 = () => {
    const Logo="test";
    let navLinks=["home","about","contact","shop"];
    const student={
        name:"prisha",
        age:'18',
        school:"no padhai se mtlb",
        classes:"kuch nahi"
    };
    const subject={
        sname:"english"
    }
  //destruction
  const {name,age,classes}=student;
  //spreead
  const num1=[1,2,3]
 const num2=[3,4,5]
 const num3=[...num1,...num2];
 const Profile={...student,...subject};
  return (
    <>
    <header className='bg-white shadow-2xl p-2 flex justify-between'>
     <div>
      <nav>
        <ul className='flex gap-[10px]'>
      {
        navLinks.map((curr)=>( 
        <li><a href='#' className='hover:text-blue-800'>{curr}</a></li>
      ))
      }
        </ul>
      </nav>
     </div>
    </header>
    <p>name:{name}</p>
    {num3}
    {JSON.stringify(Profile)}
    <img className='h-[200px] w-[200px] rounded-2xl border-6 border-pink-700 shadow-2xl shadow-blue-800 hover:border-amber-600 hover:scale-105' src="https://static.vecteezy.com/system/resources/previews/050/819/242/large_2x/romantic-blooms-red-rose-background-free-photo.jpg" alt="" srcset="" />
    <video className='h-[200px] w-[300px] mt-7  ml-7 rounded-2xl border-4 border-pink-950' autoPlay muted controls src="https://distribution.bbb3d.renderfarming.net/video/mp4/bbb_sunflower_1080p_60fps_stereo_arcc.mp4"></video>
    <iframe width="260" height="215" className='mt-5 ml-5 '  src="https://www.youtube.com/embed/rPqa-X6X_5k?si=HwDDVZF0HTfSVL4T" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    <audio controls>
      <source src={eetha} type='audio/mpeg'/>
    </audio>
    <p className='text-red-700 text-2xl border-4 mt-7 ml-5 mb-4 pt-5 pl-4 text-shadow-lg text-shadow-amber-700 border-amber-600'>prisha singh <span className='text-blue-900 font-bold text-shadow-md text-shadow-blue-500 text-transparent'>loves</span> teddy</p>
    </>
  )
}

export default Homepage1