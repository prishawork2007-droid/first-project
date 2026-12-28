// import Homepage from "./pages/Homepage"
// import Homepage1 from "./pages/Homepage1"
// import { Background } from "./pages/Background"
// import { Button } from "./components/Button"
// import Image from "./components/image"
// import Profile from "./components/Profile"
// import Studentcard from "./components/Studentcard"
// import Usercard from "./components/Usercard"
// import Productcard from "./components/Productcard"
// import Teachercard from "./components/Teachercard"

// function App(){
//   function signin(){
//     alert ("sign into account")
//    }
//    function lockme(){
//     alert ("lock the app")
   
//   }
//   let products=[
//     {name:"boots",
//  price:"999",
//  Imageurl:"https://i.pinimg.com/originals/e1/1a/0c/e11a0ce7f1a14e9d2cec89b87bb3c444.jpg"
//     },
//     {name:'shocks',
//      price:"499",
//      Imageurl:"https://i5.walmartimages.com/seo/Women-s-Fair-Isle-Socks-Ankle-Bootie-Socks-with-Geometric-Pattern-Fleece-Lined-Cuff-Warm-Indoor-Slipper-Socks-M_d47a0b81-2c37-4ebe-993b-ad3f6c7bf7f8.e2e753c59c120f2f846a86a12d787721.jpeg?odnHeight=573&odnWidth=573&odnBg=FFFFFF"
//     },
//     {name:"bracelet",
//      price:"899",
//      Imageurl:"https://th.bing.com/th/id/OIP.XaDb9WgzN5ZTiouAYxKzkAHaHa?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"
//     },
//     {name:"rings",
//       price:"2999",
//       Imageurl:"https://jewelrydesigns.com/wp-content/uploads/ER1-Shop-Diamond-Engagement-Rings-1080X1080.jpg"
//     },
//     {
//       name:"sandel",
//       price:"600",
//       Imageurl:"https://i5.walmartimages.com/seo/JeashCHAT-Women-s-Wedge-Thong-Sandals-Casual-T-Strap-Dress-Sandals-Adjustable-Buckle-Ankle-Strap-Summer-Beach-Shoes-Rubber-Soft-Sole-Orthopedic-Sanda_9cf1766e-ff8b-46c8-9025-320ec9ef43b7.65773936e06e73b3d944b165e26555cb.jpeg"
//     }

//   ]
//   return(
//     <>
//     {/* <Homepage/> */}
//     {/* <Homepage1/> */}
//     <Background/>
//     <Button buttonClick={signin}
//     buttonStyle={"text-pink-600 bg-[#0de7c1]border-blue-600 h-[30px] text-[15px] pb-7 "}
//     title="submit"/>
//     <Button buttonClick={lockme}
//     buttonStyle={"text-blue-800 bg-[#71bf55]  "}
//      title="continue"/>
//     <Image/>
//     <Profile  name={"prisha"} Age={"20"}city={"muzaffarpur"}/>
//     <Profile name={"saloni"} Age={"15"} city={"patna"} />
// <Studentcard name={"prisha"} roll={"60"} class ={"12"} school={"asian"} />
// <Usercard name={"prisha"} age={"20"} />
// <Productcard
// image={"https://bestlifeonline.com/wp-content/uploads/sites/3/2019/10/coach-boots.jpg?resize=1024"}
//  name={"boots"} price={"999"} /> 
//  <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-10">

 
//  {products.map((curr)=>(
//   <Productcard
//   name={curr.name} 
//     price={curr.price}
//     image={curr.Imageurl}

//     />
//  ))
//  }
//  </div>
//  <Teachercard  photo={"https://asianatimes.com/wp-content/uploads/2022/07/kk.png"} name={"katrina"} subject={"biology"} gender={"female"} schoolname={"asian"} joiningdate={"10/2/2009"} />
// </>

//   )
// }
// export default App
import React from 'react'
import ReactEvent from './components/ReactEvent'
import Conditional from './pages/Conditional'
import Conditional2 from './pages/Conditional2'
import Oddeven from './pages/Oddevem'
import Age from './pages/Age'
import Amount from './pages/Amount'
import Lists from './pages/Lists'
import Productlistening from './pages/Productlistening'
import Studentlist from './pages/Studentlist'
import Counter from './components/Counter'
import Password from './components/Password'
import Todo from './components/Todo'
import Signup from './pages/Signup'
import Admission from './pages/Admission'


const App = () => {
  return (
    <div>
      {/* <ReactEvent/>
      <Conditional/>
      <Conditional2/>
      <Oddeven/>
      <Age/>
      <Amount/>
      <Lists/>
      <Productlistening/>
      <Studentlist/>
      */}.
      {/* <Counter/>
      <Password/>
      <todo/> */}
      {/* <Todo/>
      <Signup/> */}
      <Admission/>
      
    </div>
    
  )
}

export default App