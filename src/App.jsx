import React,{useEffect} from 'react';
import './App.css';
import Aurora from './Components/Aurora';
import Home from'./Components/Home';
import Products from './Components/Products';
import About from './Components/About';
import Contact from './Components/Contact';
import  Login  from  './Components/Login';
import  Sign  from  './Components/Sign';
import  Blog  from  './Components/Blog';
import { HashRouter,Routes,Route } from 'react-router-dom';
import Aos from 'aos';
import 'Aos/dist/aos.css';

function App() {
useEffect(() => {
    Aos.init({
      duration: 800,
      once: true,
    });
  }, []);
  return (
    <>
      <Aurora 
        colorStops={['#5227FF', '#7cff67', '#5227FF']} 
        amplitude={1.0} 
        blend={0.5} 
      />
       <HashRouter><Routes>
        <Route path="/" element={<Home/>}/>
         <Route path="/Products" element={<Products/>}/>
         <Route path="/About" element={<About/>}/>
         <Route path="/Contact" element={<Contact/>}/>
         <Route path="/Login" element={<Login/>}/>
         <Route path="/Sign" element={<Sign/>}/>
         <Route path="/Blog" element={<Blog/>}/>
        </Routes></HashRouter>


    </>
  );
}

export default App;