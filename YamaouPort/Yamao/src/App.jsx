import { BrowserRouter, Routes, Route} from "react-router-dom"

import Navbar from "./components/Navbar"
import PortfolioHome from "./components/PortfolioHome"

import Home from "./pages/Home"
import Concepts from "./pages/Concepts"
import Design from "./pages/Design"
import Lore from "./pages/Lore"
import Worldbuilding from "./pages/Worldbuilding"
import About from "./pages/About"

function App() {
  return(
    <BrowserRouter>


      <Navbar />


      <Routes>
        <Route path="/" element={<PortfolioHome />} />
        <Route path="/home" element={<Home />} />
        <Route path="/concepts" element={<Concepts />} />
        <Route path="/design" element={<Design />} /> 
        <Route path="/lore" element={<Lore />} /> 
        <Route path="/worldbuilding" element={<Worldbuilding />} />
        <Route path="/about" element={<About />} />


      </Routes>
    
    
    
    
  
    </BrowserRouter>
  )
}

export default App
