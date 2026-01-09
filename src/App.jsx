import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

// CONTEXT PROVIDERS
import { AuthProvider } from './context/AuthContext';

// COMPONENTS
import Navbar from './components/Navbar';
import Cart from './components/Cart';
import Footer from './components/Footer';

// PAGES
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductPage from './pages/ProductPage';
import TheLab from './pages/The_Lab'; 
import Motion from './pages/Motion';
import Context from './pages/Context';
import Checkout from './pages/Checkout';
import Success from './pages/Success';
import About from './pages/About';
import Journal from './pages/Journal';
import JournalEntry from './pages/JournalEntry';
import Login from './pages/Login';
import Logistics from './pages/Logistics';

// Utility to reset scroll position on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen bg-[#050505] text-white selection:bg-[#FF0000] selection:text-white relative">
          {/* Subtle Grain Overlay for the 'Experimental' vibe */}
          <div className="fixed inset-0 pointer-events-none z-[999] opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
          
          <Navbar />
          <Cart /> 
          
          <main>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/logistics" element={<Logistics />} />
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:id" element={<ProductPage />} />
              <Route path="/the-lab" element={<TheLab />} />
              <Route path="/motion" element={<Motion />} />
              <Route path="/context" element={<Context />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/success" element={<Success />} />
              <Route path="/journal" element={<Journal />} />
              <Route path="/journal/:id" element={<JournalEntry />} />
              <Route path="/about" element={<About />} />
            </Routes>
          </main>
          
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;