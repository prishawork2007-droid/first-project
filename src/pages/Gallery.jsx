import React from 'react'

const Gallery = () => {
 const imagesdata = [
    {
        title: "car",
        image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=500"
    },
    {
        title: "bike",
        image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=500"
    },
    {
        title: "nature",
        image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=500"
    },
    {
        title: "mountain",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500"
    },
    {
        title: "flower",
        image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=500"
    },
    {
        title: "dog",
        image: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=500"
    },
    {
        title: "cat",
        image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=500"
    },
    {
        title: "bird",
        image: "https://images.unsplash.com/photo-1444464666168-49d633b86797?w=500"
    },
    {
        title: "beach",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500"
    },
    {
        title: "ocean",
        image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=500"
    },
    {
        title: "food",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500"
    },
    {
        title: "pizza",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
    },
    {
        title: "burger",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
    },
    {
        title: "coffee",
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500"
    },
    {
        title: "laptop",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
    },
    {
        title: "mobile",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
    },
    {
        title: "watch",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        title: "shoes",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        title: "house",
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=500"
    },
    {
        title: "travel",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=500"
    },
    {
        title: "elephant",
        image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=500"
    },
    {
        title: "lion",
        image: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=500"
    },
    {
        title: "tiger",
        image: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=500"
    },
    {
        title: "horse",
        image: "https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=500"
    },
    {
        title: "rabbit",
        image: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=500"
    },
    {
        title: "butterfly",
        image: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=500"
    },
    {
        title: "parrot",
        image: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=500"
    },
    {
        title: "sunset",
        image: "https://images.unsplash.com/photo-1472120435266-53107fd0c44a?w=500"
    },
    {
        title: "waterfall",
        image: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=500"
    },
    {
        title: "forest",
        image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=500"
    },
    {
        title: "desert",
        image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=500"
    },
    {
        title: "river",
        image: "https://images.unsplash.com/photo-1437482078695-73f5ca6c96e2?w=500"
    },
    {
        title: "rain",
        image: "https://images.unsplash.com/photo-1519692933481-e162a57d6721?w=500"
    },
    {
        title: "snow",
        image: "https://images.unsplash.com/photo-1517299321609-52687d1bc55a?w=500"
    },
    {
        title: "sky",
        image: "https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=500"
    },
    {
        title: "building",
        image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=500"
    },
    {
        title: "city",
        image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=500"
    },
    {
        title: "bridge",
        image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=500"
    },
    {
        title: "temple",
        image: "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=500"
    },
    {
        title: "garden",
        image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=500"
    },
    {
        title: "icecream",
        image: "https://images.unsplash.com/photo-1501446529957-6226bd447c46?w=500"
    },
    {
        title: "cake",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
    },
    {
        title: "chocolate",
        image:"https://th.bing.com/th/id/OIP.TFu2gXpScM8N2S_MQfCoXwHaLH?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"
    },
    {
        title: "strawberry",
        image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=500"
    },
    {
        title: "mango",
        image: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=500"
    },
    {
        title: "orange",
        image: "https://images.unsplash.com/photo-1547514701-42782101795e?w=500"
    },
    {
        title: "football",
        image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=500"
    },
    {
        title: "cricket",
        image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=500"
    },
    {
        title: "guitar",
        image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=500"
    },
    {
        title: "painting",
        image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=500"
    }
];

  return (
    <div className='grid grid-cols-1  sm:grid-cols-3 md:grid-cols-4  gap-2'>
    {
      imagesdata.map((curr)=>(
       <div className='relative cursor-pointer m-2 group overflow-hidden h-52 w-full'>
        <img className='hover:scale-105 hover:-translate-y-5 duration-500 ease-in-out hover:ease-in-out h-52 w-full' src={curr.image} alt="" />
        <div className='bg-black/50 text-2xl duration-500 ease-in-out hidden group-hover:block text-white shadow-lg shadow-blue-600 text-shadow-md text-shadow-blue-400 h-10 text-center font-bold group-hover:bottom-0 group-hover:ease-in-out group-hover:duration-200  uppercase absolute w-full -bottom-20'>
            <p>
                {
                    curr.title
                }
            </p>
        </div>
       </div> 
      ))
    }
    </div>
  )
}

export default Gallery