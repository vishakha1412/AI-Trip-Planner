import { Outlet } from "react-router"
import Header from "./pages/Header"

 

function App() {
 
  return (
    <>
    <Header/>
     <Outlet/>
    
    </>
  )
}

export default App
