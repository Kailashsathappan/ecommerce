import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import URL from "../components/backendurl";

function OrderHistory() {

    const navigate = useNavigate();

    const loggedInUser = JSON.parse(
        localStorage.getItem("loggedInUser")
    );

    const email = loggedInUser.email;

    const [orders, setOrders] = useState([]);
    const [currentTime, setCurrentTime] = useState(Date.now());

    // Fetch order history
    useEffect(() => {
        const fetchOrders = async () => {
            try{
                const response = URL.get("/ecommerce/orderhistory",
                    {withCredentials: true}
                )
                setOrders((await response).data.orders);
            }
            catch (error) {
                console.log("Error fetching order history:", error);
            }
        };

        fetchOrders();

        // Refresh order status every 5 seconds
        const orderTimer = setInterval(() => {
            fetchOrders();
        }, 5000);

        // Update countdown every second
        const countdownTimer = setInterval(() => {
            setCurrentTime(Date.now());
        }, 1000);

        return () => {
            clearInterval(orderTimer);
            clearInterval(countdownTimer);
        };

    }, [email]);

    const tenMinutes = 10 * 60 * 1000;

    return (
        <div className="container py-4">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <button
                    className="btn btn-outline-secondary"
                    onClick={() => navigate("/products")}
                >
                    ← Back
                </button>

                <h3 className="fw-bold mb-0">
                    My Order History
                </h3>

            </div>

            {orders.length === 0 ? (

                <div className="text-center mt-5">
                    <h5>No orders found</h5>
                    <p className="text-muted">
                        You haven't purchased any products yet.
                    </p>
                </div>

            ) : (

                orders.map((order) => {

                    const orderTime = new Date(order.Orderdate).getTime();

                    const elapsedTime = currentTime - orderTime;

                    const remainingTime = Math.max(
                        0,
                        tenMinutes - elapsedTime
                    );

                    const minutes = Math.floor(
                        remainingTime / 60000
                    );

                    const seconds = Math.floor(
                        (remainingTime % 60000) / 1000
                    );

                    const isDelivered = remainingTime === 0;

                    return (

                        <div className="card shadow-sm mb-4" key={order._id}>

                            <div className="card-body">

                                <h5 className="fw-bold mb-3">
                                    Order Details
                                </h5>

                                {order.Products.map((item, index) => (

                                    <div
                                        className="d-flex align-items-center gap-3 mb-3"
                                        key={item._id || index}
                                    >

                                        <div>
                                            <h6 className="mb-1">
                                                {item.Productname}
                                            </h6>

                                            <p className="text-muted mb-1">
                                                Price: ₹{item.Price}
                                            </p>

                                            <p className="text-muted mb-0">
                                                Quantity: {item.quantity}
                                            </p>
                                        </div>

                                    </div>
                                ))}

                                <hr />

                                <p>
                                    <strong>Total Amount:</strong> ₹{order.Amount}
                                </p>

                                <p>
                                    <strong>Order Date:</strong>{" "}
                                    {new Date(order.Orderdate).toLocaleString()}
                                </p>

                                <p>
                                    <strong>Delivery Status:</strong>{" "}
                                    <span className={`badge ${isDelivered ? "bg-success" : "bg-warning text-dark"}`}>
                                        {isDelivered ? "Delivered" : "Pending"}
                                    </span>
                                </p>

                                {!isDelivered && (
                                    <p className="text-primary fw-bold">
                                        Estimated delivery in: {minutes}:
                                        {String(seconds).padStart(2, "0")}
                                    </p>
                                )}
                            </div>
                        </div>
                    );
                })
            )}
        </div>
    );
}

export default OrderHistory;
