import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { addToCart, increment, decrement } from "../redux/cartslice";
import URL from "./backendurl";

function Viewprodt() {

    const navigate = useNavigate();

    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    const dispatch = useDispatch();
    
    // Get cart from Redux store
    const cart = useSelector(
        (state) => state.cart.items
    );

    const [product, setProduct] = useState([]);
    const [category, setCategory] = useState("All");

    // Fetch products from database
    useEffect(() => {
        const getproducts = async () => {
            try{
                const response = await URL.get("/ecommerce/products");
                setProduct(response.data.products);
            }
            catch (error) {
                console.log("Error fetching products:", error);
            }
        };
        getproducts();
    }, []);

    // Filter products by category
    const filteredproducts = category === "All"
        ? product
        : product.filter((prolist) => prolist.Category === category);

    // Get total quantity of products in cart
    const cartCount = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    // Logout function
    const handleLogout = () => {
        localStorage.removeItem("loggedInUser");
        navigate("/", { replace: true });
    };

    return (
    <div className="container py-4">
        {/* Top Navigation */}
        <div className="d-flex justify-content-between align-items-center mb-4">

            {/* Left Section */}
            <div>
                {loggedInUser.role === "admin" && (
                    <button
                        className="btn btn-outline-secondary"
                        onClick={() => navigate("/addproduct")}
                    >
                        ← Add Product
                    </button>
                )}
            </div>

            {/* Center Section */}
            <h3 className="fw-bold mb-0">
                Our Products
            </h3>

            {/* Right Section */}
            <div className="d-flex gap-2">

                <button
                    className="btn btn-primary"
                    onClick={() => navigate("/orderhistory")}
                >
                    Order History
                </button>

                <button
                    className="btn btn-success"
                    onClick={() => navigate("/cart")}
                >
                    Cart ({cartCount})
                </button>

                <button
                    className="btn btn-danger"
                    onClick={handleLogout}
                >
                    Logout
                </button>
            </div>
</div>

            {/* Category Filter */}
            <div className="mb-4">

                <label className="form-label fw-bold">
                    Filter by Category:
                </label>

                <select
                    className="form-select"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option value="All">All Products</option>
                    <option value="Snacks">Snacks</option>
                    <option value="Food">Food</option>
                    <option value="Beverages">Beverages</option>
                    <option value="Groceries">Groceries</option>
                    <option value="Personal Care">Personal Care</option>
                </select>

            </div>


            {/* Display Products */}
            <div className="row">

                {filteredproducts.map((prolist) => {

                    // Check whether this product is already in cart
                    const cartItem = cart.find(
                        (item) => item._id === prolist._id
                    );

                    // Get selected quantity
                    const quantity = cartItem ? cartItem.quantity : 0;

                    return (

                        <div
                            className="col-md-4 col-lg-3 mb-4"
                            key={prolist._id}
                        >

                            <div className="card h-100 shadow-sm">

                                <img
                                    src={prolist.Imageurl}
                                    alt={prolist.Productname}
                                    className="card-img-top p-3"
                                    style={{
                                        height: "200px",
                                        objectFit: "contain"
                                    }}
                                />

                                <div className="card-body">

                                    <h5 className="card-title fw-bold">
                                        {prolist.Productname}
                                    </h5>

                                    <p className="text-muted mb-2">
                                        Category: {prolist.Category}
                                    </p>

                                    <h5 className="text-primary fw-bold">
                                        ₹{prolist.Price}
                                    </h5>

                                    <p className="mb-3">
                                        Stock: {prolist.Stock}
                                    </p>


                                    {/* Add to Cart or Quantity Controls */}
                                    {quantity === 0 ? (

                                        <button
                                            className="btn btn-primary w-100"
                                            onClick={() => dispatch(addToCart(prolist))}
                                        >
                                            ADD TO CART
                                        </button>

                                    ) : (

                                        <div className="d-flex align-items-center justify-content-between">

                                            <button
                                                className="btn btn-danger"
                                                onClick={() => dispatch(decrement(prolist._id))}
                                            >
                                                -
                                            </button>

                                            <span className="fw-bold fs-5">
                                                {quantity}
                                            </span>

                                            <button
                                                className="btn btn-success"
                                                onClick={() =>  dispatch(increment(prolist._id))}
                                                disabled={quantity >= prolist.Stock}
                                            >
                                                +
                                            </button>

                                        </div>

                                    )}

                                </div>

                            </div>

                        </div>

                    );

                })}


                {filteredproducts.length === 0 && (

                    <p className="text-center mt-4">
                        No products available in this category.
                    </p>

                )}

            </div>

        </div>

    );

}

export default Viewprodt;
