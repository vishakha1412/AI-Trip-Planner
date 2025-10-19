import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Router, RouterProvider } from 'react-router'
import { createBrowserRouter, createRoutesFromElements, Route } from 'react-router-dom'
import { Home } from './pages/Home.jsx'
import { CreateTrip } from './pages/CreateTrip.jsx'


 
  const router=createBrowserRouter( 
    createRoutesFromElements([
      <Route path='/' element={<App/>}>
        <Route path='/' element={<Home/>} />
        <Route path='/createtrip' element={<CreateTrip/>} />
      </Route>
    ])
  )

createRoot(document.getElementById('root')).render(

  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
