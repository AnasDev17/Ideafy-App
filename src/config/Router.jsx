import React from 'react'
import { Route, Routes } from 'react-router'
import HomePage from '../pages/HomePage'
import LoginPage from '../pages/LoginPage'
import SignUpPage from '../pages/SignUpPage'
import MainPage from '../pages/MainPage'
function Router() {
  return (
    <>
<Routes>
    <Route path="/" element={<HomePage/>}/>
    <Route path="/login" element={<LoginPage/>}/>
    <Route path="/signUp" element={<SignUpPage/>}/>
    <Route path="/main" element={<MainPage/>}/>
</Routes>

    
    </>
  )
}

export default Router