
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { StoreProvider } from "./context/StoreContext.jsx";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Coupons from "./pages/Coupons";
import Checkout from "./pages/Checkout";
import Success from "./pages/Success";
import "./App.css";

function App() {
  return (
      <BrowserRouter>
        <StoreProvider>
          <Navbar />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/coupons" element={<Coupons />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/success" element={<Success />} />
            <Route path="*" element={<Home />} />
          </Routes>

          <footer className="footer">
            <h2 className="logo">DAYFORM<span>.</span></h2>
            <p>Everyday fits. Every age.</p>
            <p>© 2026 DAYFORM. All rights reserved.</p>
          </footer>
        </StoreProvider>
      </BrowserRouter>
  );
}

export default App;
