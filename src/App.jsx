import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header1 from './components/Header1';

import Home from './components/pages/Home';
import ProductPage from './components/pages/ProductPage'; 
import Footer from './components/Next_Page/Footer';
import Newsletter from './components/Next_Page/Newsletter';
import TechPage from './components/pages/TechPage';
import ProductDetail from './components/pages/SingleProduct';
import SingleProduct from './components/pages/SingleProduct';
import MyCart from './components/pages/MyCart';

const App = () => {
    return (
        <BrowserRouter>
                <Header1 />
            <div className="h-[100%] bg-blue-50 ">
                
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/mycart" element={<MyCart />} />

                    <Route path="/products" element={<ProductPage />} />
                    <Route path="/products/techpage" element={<TechPage />} />
                    <Route path="/products/techpage/productdetails" element={<SingleProduct />} />
                </Routes>
                <Newsletter/>

                <Footer/>

                  
            </div>
        </BrowserRouter>
    )
}

export default App;