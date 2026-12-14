import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import URL from "../components/backendurl";

function Login() {

    const navigate = useNavigate();

    const [mail, setMail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    // Check whether user is already logged in
    useEffect(() => {

        const storedUser = localStorage.getItem("loggedInUser");

        if (storedUser) {
            const loggedInUser = JSON.parse(storedUser);

            if (loggedInUser.role === "admin") {
                navigate("/addproduct", { replace: true });
            }
            else if (loggedInUser.role === "customer") {
                navigate("/products", { replace: true });
            }
        }

    }, [navigate]);

    // Login function
    const handlelogin = async (e) => {
        e.preventDefault();

        const user = {
            EMAIL: mail,
            PASSWORD: password,
        };
        URL.post("/ecommerce/auth/login", user ,  
            {
        withCredentials: true
    })
        .then((response) => {
            setMessage(response.data.message);

            const loggedInUser = {
                email: mail,
                role: response.data.Role
            };

            localStorage.setItem(
                "loggedInUser",
                JSON.stringify(loggedInUser)
            );

            // Navigate according to user role
            if (response.data.Role === "admin") {
                navigate("/products");
            }
            else if (response.data.Role === "customer") {
                navigate("/products");
            }

        })
        .catch((error) => {
            setMessage(
                alert(error.response?.data?.message || "Login Failed")
            );
        });
    };

    return (

        <div className="container d-flex justify-content-center align-items-center min-vh-100">

            <div className="card shadow p-4" style={{ width: "400px" }}>

                <form onSubmit={handlelogin}>

                    <h2 className="text-center mb-4">
                        Login
                    </h2>

                    {/* Email */}
                    <div className="mb-3">

                        <label className="form-label">
                            EMAIL:
                        </label>

                        <input
                            type="email"
                            className="form-control"
                            placeholder="Enter your email"
                            value={mail}
                            onChange={(e) => setMail(e.target.value)}
                            required
                        />

                    </div>

                    {/* Password */}
                    <div className="mb-3">

                        <label className="form-label">
                            PASSWORD:
                        </label>

                        <input
                            type="password"
                            className="form-control"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                    </div>

                    {/* Login button */}
                    <button
                        type="submit"
                        className="btn btn-primary w-100"
                    >
                        LOGIN
                    </button>

                    {/* Signup link */}
                    <p className="text-center mt-3 mb-0">
                        Don't have an account? <Link to="/signup"> Sign Up </Link>
                    </p>
                </form>
            </div>
        </div>
    );
}

export default Login;
