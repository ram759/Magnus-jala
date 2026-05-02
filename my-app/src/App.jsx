
import React from 'react'
import Register from './components/Register'
import Home from "./Dashboard/home";

import { Navigate } from 'react-router-dom';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'
import Search from './employees/search'; 
import Create from './employees/create';
import Layout from './components/layout';// (Or whatever folder your Search.jsx is inside, like './pages/Search')


function App() {
  
  
  return (
    <>
    <Routes>
  {/* Assuming your Login/Register pages DO NOT have the sidebar */}
  <Route path="/" element={<Register />} />


  {/* Wrap your Dashboard pages inside the Layout! */}
  <Route path="/home" element={<Layout><Home /></Layout>}/>
  <Route path="/search" element={<Layout><Search /></Layout>} />
  <Route path="/create" element={<Layout><Create /></Layout>} />
</Routes>
  </>
  );
}
export default App;
