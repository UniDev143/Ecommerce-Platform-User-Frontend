import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainPage from './Pages/MainPage';
import AddToCart from './Pages/AddToCart';
import CategoryPage from './Pages/CategoryPage';
import ProductDes from './Pages/ProductDes';

function App() {
  return (
    
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/cart" element={<AddToCart />} />
        <Route path="/category/:type" element={<CategoryPage />} />
        <Route path="/product/:id" element={<ProductDes />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
