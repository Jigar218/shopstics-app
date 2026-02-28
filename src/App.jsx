import { BrowserRouter, Route, Routes } from "react-router-dom";
import LayoutDesign from "./pages/layout/LayoutDesign";
import "react-toastify/dist/ReactToastify.css";
import MainContent from "./pages/layout/MainContent";
import { ToastContainer } from "react-toastify";
import Navbar from "./pages/layout/Navbar";
import Footer from "./pages/layout/Footer";
import SingleProduct from "./component/categories/SingleProduct";
import ViewOrders from "./component/orders/ViewOrders";
import AllProducts from "./component/categories/AllProducts";
import AddCart from "./component/cart/AddCart";
import PayDetails from "./component/cart/PayDetails";
import OrderConfirm from "./component/orders/OrderConfirm";
import WishListProduct from "./component/cart/WishListProduct";
import OrderDetails from "./component/orders/OrderDetails";
import LoginForm from "./component/user/LoginForm";
import SignupForm from "./component/user/SignupForm";

function App() {
  return (
    <>
      <div className="min-h-screen bg-gray-50 dark:bg-[#080808] text-gray-900 dark:text-white transition-colors duration-300">
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path="/" element={<LayoutDesign />}>
              <Route index element={<MainContent />} />
              <Route path="/login" element={<LoginForm />} />
              <Route path="/signup" element={<SignupForm />} />
              <Route path="/product/:id" element={<SingleProduct />} />
              <Route path="/orders" element={<ViewOrders />} />
              <Route path="/products" element={<AllProducts />} />
              <Route path="/addtocart" element={<AddCart />} />
              <Route path="/checkout" element={<PayDetails />} />
              <Route path="/orderplaced" element={<OrderConfirm />} />
              <Route path="/wishlist" element={<WishListProduct />} />
              <Route path="/orders/:orderId" element={<OrderDetails />} />
            </Route>
          </Routes>
          <Footer />
          <ToastContainer position="top-right" autoClose={2000} />
        </BrowserRouter>
      </div>
    </>
  );
}

export default App;
