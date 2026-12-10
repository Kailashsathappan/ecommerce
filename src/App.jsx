import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import Signup from "./pages/signup";
import Cart from "./pages/cart";
import Delivery from "./pages/delivary";
import Orderhistory from "./pages/orderhistory";
import Addproduct from "./components/addproduct";
import Products from "./components/productlist";
import Protect from "./components/protecter";
import CartProvider from "./context/cardmanage";

function App() {

    return (
        <CartProvider>
            <BrowserRouter>
                <Routes>
                    {/* Login Page */}
                    <Route path="/" element={<Login />} />

                    {/* Signup Page */}
                    <Route path="/signup" element={<Signup />} />

                    {/* Admin Add Product Page */}
                    <Route path="/addproduct" element={ <Protect allowedRole="admin"> <Addproduct /> </Protect> }/>

                    {/* Customer Products Page */}
                    <Route path="/products" element={ <Protect allowedRole={["admin" , "customer"]}> <Products /> </Protect> }/>

                    {/* Customer Cart Page */}
                    <Route path="/cart" element={ <Protect allowedRole={["admin" , "customer"]}> <Cart /> </Protect> }/>

                    {/* Delivery Page */}
                    <Route path="/delivery" element={ <Protect allowedRole={["admin" , "customer"]}> <Delivery /> </Protect> }/>
                    
                    {/* orderHistory */}
                    <Route path="/orderhistory" element={ <Protect allowedRole={["admin","customer"]}> <Orderhistory /> </Protect> }/>
                </Routes>
            </BrowserRouter>
        </CartProvider>
    );
}

export default App;
