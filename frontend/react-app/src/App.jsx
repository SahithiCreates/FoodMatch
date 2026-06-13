import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import MyClaims from './pages/MyClaims';
import MyDonations from './pages/MyDonations';
import CreateDonation from './pages/createDonation';
import './index.css';

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/myclaims" element={<MyClaims />} />
      <Route path="/my-donations" element={<MyDonations />} />
      <Route path="/createdonation" element={<CreateDonation />} />
    </Routes>
  );
};


export default App;