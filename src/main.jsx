import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Route, Routes } from 'react-router'
import Home from './Home.jsx'
import About from './About.jsx'
import Product from './data/Product.jsx'
import Seller from './data/Seller.jsx'
import Customer from './data/Customer.jsx'
import Data from './data/Data.jsx'
import DataLayout from './data/DataLayout.jsx'
import ProductDetail from './data/ProductDetail.jsx'
import Image from './Image.jsx'
import NotFound from './NotFound.jsx'
import ProductSearch from './data/ProductSearch.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home/>}/> {/* default route */}
          <Route path="/about" element={<About/>}/>  {/* path=kasih nama route element=ararhin ke page */}
          <Route path="/images/*" element={<Image/>}/>  {/* star segment, enable semua char untuk di get. contoh: Image : c:/resbob.png*/}

          {/* nested route */}
          <Route path="/data" element={<DataLayout/>}> {/* data layout mengandung outlet yang bisa berganti dinamis sesuai dengan child page nya */}
            <Route index element={<Data/>}/> {/* index route, baseUrl/data  muncul data page */}
            <Route path="products" element={<Product/>}/> {/* baseUrl/data/products */}
            <Route path="customers" element={<Customer/>}/> {/* baseUrl/data/customers */}
            <Route path="sellers" element={<Seller/>}/> {/* baseUrl/data/sellers */}
            <Route path="products/:id" element={<ProductDetail/>}/> {/* /:id dinamis route param */}
            <Route path="products/search" element={<ProductSearch/>}/>
          </Route>
          <Route path="/*" element={<NotFound/>}/>  {/* star segment, akan mengarahkan ke page not found jika user akses route tidak terdaftar */}

        </Routes>
      </BrowserRouter>
  </StrictMode>,
)
