// client/src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { CartProvider }  from './context/CartContext';
import { AuthProvider }  from './context/AuthContext';

import Navbar      from './components/Navbar';
import Footer      from './components/Footer';
import Chatbot     from './components/Chatbot';

import Home        from './pages/Home';
import MenuPage    from './pages/MenuPage';
import CartPage    from './pages/CartPage';
import OrderPage   from './pages/OrderPage';
import LoginPage   from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboard from './pages/AdminDashboard';
import AdminFoodsPage from './pages/AdminFoodsPage';
import AdminOrdersPage from './pages/AdminOrdersPage';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<MenuPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/order" element={<OrderPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/admin/login" element={<AdminLoginPage />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/foods" element={<AdminFoodsPage />} />
              <Route path="/admin/orders" element={<AdminOrdersPage />} />
            </Routes>
          </main>
          <Footer />
          <Chatbot />
          <ToastContainer
            position="bottom-right"
            autoClose={2500}
            hideProgressBar={false}
            newestOnTop
            theme="dark"
          />
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
