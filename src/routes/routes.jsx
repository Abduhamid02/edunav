import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Birinchi from '../pages/birinchi'
import Ikkinchi from '../pages/ikkinchi'
import Tashkilot from '../pages/tashkilot'
import Profile from '../pages/profile'
import Xodim from '../pages/xodim'
import Xona from '../pages/xona'
import Azolik from '../pages/azolik'
import Darslik from '../pages/darslik'
import Jadval from '../pages/jadval'
import Sharh from '../pages/sharh'
import Mijozlar from '../pages/mijozlar'
import Moliya from '../pages/moliya'
import Tashrif from '../pages/tashrif'
import Sozlamalar from '../pages/sozlamalar'
import '../css/style.css'
import '../css/style2.css'
import '../css/style3.css'
import '../css/style4.css'
import '../css/style5.css'
import '../css/style6.css'
import '../css/style7.css'
import '../css/style8.css'
import '../css/style9.css'
import '../css/style10.css'
import '../css/style11.css'
import '../css/style12.css'
import '../css/style13.css'
import '../css/style14.css'


export default function routes() {
  return (
    <BrowserRouter>
    <Routes>
         <Route path='/'  element={<Birinchi/>}/>
         <Route path='/ikkinchi'  element={<Ikkinchi/>}/>
         <Route path='/profile'  element={<Profile/>}/>
         <Route path='/tashkilot' element={<Tashkilot/>}/>
         <Route path='/xodim' element={<Xodim/>}/> 
         <Route path='/xona' element={<Xona/>}/>
         <Route path='/azolik' element={<Azolik/>}/>
         <Route path='/darslik' element={<Darslik/>}/>
         <Route path='/jadval' element={<Jadval/>}/>
         <Route path='/sharh' element={<Sharh/>}/>
         <Route path='/mijozlar' element={<Mijozlar/>}/>
         <Route path='/moliya' element={<Moliya/>}/>
         <Route path='/tashrif' element={<Tashrif/>}/>
         <Route path='/sozlamalar' element={<Sozlamalar/>}/>
    </Routes>

</BrowserRouter>
  )
}
