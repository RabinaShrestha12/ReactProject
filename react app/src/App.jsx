import { BrowserRouter, Route, Routes } from "react-router-dom";
import Index from "./pages";
import About from "./pages/About";
import CreateStudent from "./pages/CreateStudent";
import React from "react";


const App =()=>{
 return(
    
    <BrowserRouter>
    <Routes>
        <Route path="/" element={<Index/>} />
        <Route path= "/index" element={(<Index/>)} />
        <Route path="/about" element={(<About/>)}/>
        <Route path="/add" element={<CreateStudent/>} />
        
    </Routes>
    </BrowserRouter>
    
 )
  
}
export default App