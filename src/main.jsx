import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client';
import {BrowserRouter,Route,Routes} from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import HomePage from './landing_page/home/HomePage.jsx'
import SignUp from './landing_page/signup/SignUp.jsx';
import AboutPage from './landing_page/about/AboutPage.jsx';
import PricingPage from './landing_page/pricing/PricingPage.jsx';
import ProductPage from './landing_page/products/ProductPage.jsx';
import SupportPage from './landing_page/support/SupportPage.jsx';
import Navbar from './landing_page/Navbar.jsx';
import Footer from './landing_page/Footer.jsx';
import NotFound from './landing_page/NotFound.jsx';
import Login from './landing_page/signup/Login.jsx';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/' element={<HomePage/>}></Route>
      <Route path='/signup' element={<SignUp/>}></Route>
      <Route path="/login" element={<Login/>} />
      <Route path='/products' element={<ProductPage/>}></Route>
      <Route path='/about' element={<AboutPage/>}></Route>
      <Route path='/pricing' element={<PricingPage/>}></Route>
      <Route path='/support' element={<SupportPage/>}></Route>
      <Route path='/*' element={<NotFound/>}></Route>
    </Routes>
    <Footer/>
  </BrowserRouter>
)
