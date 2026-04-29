import Home from "./components/Home";
import Products from "./components/Products";
import ProductDetails from "./components/ProductDetails";
import NotFound from "./components/NotFound";
import { Routes, Route } from "react-router-dom";
import FeaturedProducts from "./components/FeaturedProducts";
import AllProducts from "./components/All-Products";
import Navbar from "./components/NavBar";
// import Navbar from "./components/NavBar";

const App=()=> {
  return (
    <div>
      <Navbar/>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />}>
          <Route index element={<AllProducts />} />
          <Route path="featured" element={<FeaturedProducts />} />
        </Route>
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
