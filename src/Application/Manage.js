import React, { lazy, Suspense } from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
// import RegisterNew from '../Context/RegisterNew'
// import Home from '../Context/Home'
// import LoginPage from '../Context/LoginPage'
const Home=lazy(()=>import("./Context/Home"))
const LoginPage=lazy(()=>import("./Context/LoginPage"))
const RegisterNew=lazy(()=>import("./Context/RegisterNew"))
const Manage = () => {
  return (
    <div>
      <BrowserRouter>
      <Suspense fallback={<h1>Loading...</h1>}>
      <nav>
      <Link to="/LoginPage">Login</Link>
      <Link to="/RegisterNew">Registration</Link>
    </nav>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/LoginPage' element={<LoginPage/>}/>
        <Route path='/RegisterNew' element={<RegisterNew/>}/>
      </Routes>
      </Suspense>
      </BrowserRouter>
    </div>
  )
}

export default Manage
