import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/cardmanage";

import { useSelector, useDispatch } from "react-redux";
import { increment, decrement } from "../redux/cartslice";

import URL from "../components/backendurl";

function Cart() {

    const navigate = useNavigate();

    const loggedInUser = JSON.parse(
        localStorage.getItem("loggedInUser")
    );

    // Existing Context functions
    const {
        setCart,
        removeProduct,
        grandTotal: contextGrandTotal
    } = useContext(CartContext);

    // Redux
    const dispatch = useDispatch();

    const cart = useSelector(
        (state) => state.cart.items
    );

    // Calculate total using Redux cart
    const grandTotal = cart.reduce(
        (total, item) =>
            total + item.Price * item.quantity,
        0
    );

    // Purchase function
    const handlePurchase = async () => {
        try {
            const response = await URL.post(
                "/ecommerce/purchase",
                {
                    Customeremail: loggedInUser.email,
                    Amount: grandTotal,
                    items: cart.map((item) => ({
                        _id: item._id,
                        quantity: item.quantity
                    }))
                },
                {
                    withCredentials: true
                }
            );

            const order = {
                items: cart,
                totalAmount: grandTotal,
                orderTime: Date.now()
            };

            localStorage.setItem(
                "latestOrder",
                JSON.stringify(order)
            );

            // Existing Context cart clearing
            setCart([]);

            localStorage.setItem(
                "cart",
                JSON.stringify([])
            );

            navigate("/delivery");

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Purchase failed"
            );
        }
    };

    // Logout function
    const handleLogout = () => {

        localStorage.removeItem("loggedInUser");

        navigate("/", { replace: true });

    };

    return (

        <div className="container py-5">
            {/* Top Navigation */}
            <div className="d-flex justify-content-between align-items-center mb-4">

                <button
                    className="btn btn-outline-secondary"
                    onClick={() => navigate("/products")}
                >
                    ← Back
                </button>

                <h2 className="fw-bold mb-0">
                    My Shopping Cart
                </h2>

                <div className="d-flex gap-2">

                    <button
                        className="btn btn-primary"
                        onClick={() => navigate("/orderhistory")}
                    >
                        Order History
                    </button>

                    <button
                        className="btn btn-danger"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                </div>

            </div>

            {cart.length === 0 ? (

                <h4 className="text-center text-muted">
                    Your cart is empty!
                </h4>

            ) : (

                <>

                    {cart.map((item) => (

                        <div
                            className="card mb-4 shadow-sm"
                            key={item._id}
                        >

                            <div className="row g-0 align-items-center">

                                {/* Product Image */}
                                <div className="col-md-3 text-center">

                                    <img
                                        src={item.Imageurl}
                                        alt={item.Productname}
                                        className="img-fluid p-3"
                                        style={{
                                            height: "180px",
                                            objectFit: "contain"
                                        }}
                                    />

                                </div>

                                {/* Product Details */}
                                <div className="col-md-5">

                                    <div className="card-body">

                                        <h5 className="fw-bold">
                                            {item.Productname}
                                        </h5>

                                        <p className="text-muted">
                                            Category: {item.Category}
                                        </p>

                                        <h6 className="text-primary">
                                            Price: ₹{item.Price}
                                        </h6>

                                        <h6>
                                            Quantity: {item.quantity}
                                        </h6>

                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() =>
                                                removeProduct(item._id)
                                            }
                                        >
                                            Remove
                                        </button>

                                    </div>
                                </div>

                                {/* Quantity and Total */}
                                <div className="col-md-4 text-center">
                                    <div className="d-flex justify-content-center align-items-center gap-3 mb-3">
                                        {/* Redux Decrement */}
                                        <button
                                            className="btn btn-outline-primary"
                                            onClick={() =>
                                                dispatch(decrement(item._id))
                                            }
                                            disabled={item.quantity <= 1}
                                        >
                                            -
                                        </button>

                                        <h5 className="mb-0">
                                            {item.quantity}
                                        </h5>

                                        {/* Redux Increment */}
                                        <button
                                            className="btn btn-outline-primary"
                                            onClick={() =>
                                                dispatch(increment(item._id))
                                            }
                                            disabled={
                                                item.quantity >= item.Stock
                                            }
                                        >
                                            +
                                        </button>
                                    </div>

                                    <h5 className="fw-bold text-success">
                                        Total: ₹{item.Price * item.quantity}
                                    </h5>
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* Grand Total */}
                    <div className="card p-4 shadow-sm">

                        <div className="d-flex justify-content-between align-items-center">

                            <h4 className="fw-bold">
                                Total:
                            </h4>

                            <h3 className="text-success fw-bold">
                                ₹{grandTotal}
                            </h3>

                        </div>

                        <button
                            className="btn btn-success btn-sm px-2 ms-auto mt-3"
                            style={{ width: "100px" }} onClick={handlePurchase}
                        >
                            PURCHASE
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}

export default Cart;
