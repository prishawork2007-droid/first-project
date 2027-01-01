import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Homepage from './pages/Homepage'
import Signup from './pages/Signup'
import Admission from './pages/Admission'
import Navbar from './components/Navbar'
import Productcard from './components/Productcard'
import Studentlist from './pages/Studentlist'
import Contactus from './pages/Contactus'
import Aboutus from './pages/Aboutus'
import Gallery from './pages/Gallery'
import Cooking from './pages/cooking'
import  Watch  from './pages/Watch'
const App = () => {
  return (
    <div>
        <BrowserRouter>
          <Navbar/>
          <Routes>
           <Route path='/' element={<Homepage/>}/>
           <Route path='/signup' element={<Signup/>}/>
           <Route path='/Admission' element={<Admission/>}/>
           <Route path='/productcard' element={<Productcard/>}/>
           <Route path='/Studentlist' element={<Studentlist/>} />
           <Route path='/contactus'  element={<Contactus/>}/>
           <Route path='/aboutus' element={<Aboutus/>} />
           <Route path='/Gallery' element={<Gallery/>} />
           <Route path='/Cooking' element={<Cooking/>}/>
           <Route path='Watch' element={<Watch/>}/>
          </Routes>
        </BrowserRouter>
        
    </div>
  )
}

export default App