import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Booking from './pages/Booking';
import Auth from './pages/Auth';
import AddCar from './pages/AddCar';
import EditCar from './pages/EditCar';
import CarDetail from './pages/CarDetail';
import Crm from './pages/Crm';
import AdminDashboard from './pages/AdminDashboard';
import DifyChatWidget from './components/chat/DifyChatWidget';
import './App.css';

function ScrollToTop() {
  const { pathname, state } = useLocation();

  useEffect(() => {
    if (!state?.scrollTo) {
      window.scrollTo(0, 0);
    }
  }, [pathname, state]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/admin/add-car" element={<AddCar />} />
        <Route path="/admin/edit-car/:id" element={<EditCar />} />
        <Route path="/crm" element={<Crm />} />
        <Route path="/megacars/:id" element={<CarDetail />} />
      </Routes>
      <Footer />
      <DifyChatWidget />
    </BrowserRouter>
  );
}

export default App;
