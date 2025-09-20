import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Component/Header'
import Tables from './Component/Table'
import Modals from './Component/Modals'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './Login'
import AddProductPopup from './Component/AddProductPopup'
// import UpdateProducts from './Component/UpdateProducts'
import Signup from './Component/Signup'
import UsersTable from './Component/UsersTable'
// import UpdatePRoduct from './Component/UpdatePRoduct'
import BookTable from './Component/BookTable'


function App() {

  return (
    // <div>
    //   <AddProductForm />
    //   <AddProductPopup/>
    // </div>
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/product_table" element={<Tables />} />
        <Route path="/login" element={<Login />} />
        {/* <Route path="/update_product/:id" element={<UpdateProducts />} /> */}
        <Route path="/signup" element={<Signup />} />
        {/* <Route path="/add" element={<AddProductPopup />} /> */}
        <Route path="/users_table" element={<UsersTable />} />
        {/* <Route path="/updateproduct/:id" element={<UpdatePRoduct />} /> */}
        <Route path="/book_table" element={<BookTable />} />
        {/* <Route path="/update_book/:id" element={<UpdateBooks />} /> */}

        {/* <Route path="/add_product" element={<AddProductPopup />} /> */}
      </Routes>
    </BrowserRouter>

  )
}

export default App
