import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Delivery() {

    const navigate = useNavigate();

    const [order, setOrder] = useState(() => {
        const savedOrder = localStorage.getItem("latestOrder");
        return savedOrder ? JSON.parse(savedOrder) : null;
    });

    const [currentTime, setCurrentTime] = useState(Date.now());

    // Update current time every second
    useEffect(() => {

        const timer = setInterval(() => {
            setCurrentTime(Date.now());
        }, 1000);

        return () => clearInterval(timer);

    }, []);

// Logout function
    const handleLogout = () => {

        localStorage.removeItem("loggedInUser");

        navigate("/", { replace: true });

    };

    if (!order) {
        return (
            <div className="container py-5 text-center">
                <h3>No order found!</h3>

                <button
                    className="btn btn-primary mt-3"
                    onClick={() => navigate("/products")}
                >
                    Back to Products
                </button>
            </div>
        );
    }

    // Check whether 10 minutes have passed
    const tenMinutes = 10 * 60 * 1000;

    const elapsedTime = currentTime - order.orderTime;

    const isDelivered = elapsedTime >= tenMinutes;

    // Calculate remaining time
    const remainingTime = Math.max(0, tenMinutes - elapsedTime);

    const minutes = Math.floor(remainingTime / 60000);

    const seconds = Math.floor((remainingTime % 60000) / 1000);

    return (

        <div className="container py-5">
            {/* Top Navigation */}
            <div className="d-flex justify-content-between align-items-center mb-4">

                <button
                    className="btn btn-outline-secondary"
                    onClick={() => navigate("/cart")}
                >
                   Cart
                </button>

                <button
                    className="btn btn-danger"
                    onClick={handleLogout}
                >
                    Logout
                </button>
            </div>

            <h2 className="text-center fw-bold mb-4">
                Order Delivery Details
            </h2>

            {/* Delivery Status */}
            <div className="card shadow-sm p-4 mb-4 text-center">

                <h4 className="fw-bold">
                    Order Status
                </h4>

                {isDelivered ? (

                    <h3 className="text-success">
                        Order Delivered Successfully!
                    </h3>

                ) : (

                    <>
                        <h3 className="text-warning">
                            Order Preparing
                        </h3>

                        <h4>
                            Estimated Delivery
                        </h4>

                        <h2 className="text-primary">
                            {minutes}:{String(seconds).padStart(2, "0")}
                        </h2>
                    </>

                )}

            </div>


            {/* Order Information */}
            <div className="card shadow-sm p-4 mb-4">

                <h4 className="fw-bold mb-3">
                    Order Information
                </h4>

                <p>
                    <strong>Order Time:</strong>{" "}
                    {new Date(order.orderTime).toLocaleString("en-IN")}
                </p>

                <p>
                    <strong>Total Amount:</strong> ₹{order.totalAmount}
                </p>

            </div>


            {/* Ordered Products */}
            <div className="card shadow-sm p-4">

                <h4 className="fw-bold mb-3">
                    Your Ordered Products
                </h4>

                {order.items.map((item) => (

                    <div
                        key={item._id}
                        className="d-flex justify-content-between align-items-center border-bottom py-3"
                    >

                        <div>
                            <h6 className="fw-bold">
                                {item.Productname}
                            </h6>

                            <p className="text-muted mb-0">
                                Quantity: {item.quantity}
                            </p>
                        </div>

                        <h6 className="text-success">
                            ₹{item.Price * item.quantity}
                        </h6>

                    </div>

                ))}

                <div className="d-flex justify-content-between mt-4">

                    <h5 className="fw-bold">
                        Grand Total:
                    </h5>

                    <h5 className="fw-bold text-success">
                        ₹{order.totalAmount}
                    </h5>

                </div>

            </div>


            <div className="text-center mt-4">

                <button
                    className="btn btn-primary"
                    onClick={() => navigate("/products")}
                >
                    Continue Shopping
                </button>

            </div>

        </div>

    );

}

export default Delivery;
