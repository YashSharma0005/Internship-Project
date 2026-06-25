import { Component, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
// import Welcome from './Component/Welcome'
// import Greet from "./Component/Greet";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginForm from "./Component/LoginForm";
import SignupForm from "./Component/SignUp_page";
import LandingPage from './Component/Landindpage'


function App() {
  return (
    <BrowserRouter>
      <Routes>
       
        <Route path="/" element={<LoginForm />} />
        <Route path="/signup" element={<SignupForm />} />
        <Route path="/dashboard" element={<LandingPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

