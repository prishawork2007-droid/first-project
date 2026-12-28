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
          </Routes>
        </BrowserRouter>
        
    </div>
  )
}

export default App