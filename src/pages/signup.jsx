import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import URL from "../components/backendurl";

function Signup() {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [role, setRole] = useState("customer");
    const [message , setMessage] = useState("")

    

const handlesignup = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
        alert("Passwords do not match");
        return;
    }

    const newuser = {
        NAME: name,
        EMAIL: email,
        PHONE: phone,
        PASSWORD: password,
        ROLE: role,
    };

    try {
        const response = await URL.post("/ecommerce/auth/signup", newuser);
        setMessage(response.data.message);
        navigate("/");

    } catch (error) {
        if (error.response?.status === 409) {
            alert(error.response.data.message);
        }
        else if (error.response?.status === 500) {
            alert("Failed to Create User");
        }
        else {
            alert("Something Went Wrong");
        }
    }
};


    return (
        <div className="container d-flex justify-content-center align-items-center min-vh-100">

            <div className="card shadow p-4" style={{ width: "450px" }}>

                <form onSubmit={handlesignup}>
                    <h2 className="text-center mb-4">Sign Up</h2>

                    <div className="mb-3">
                        <label className="form-label">Name</label>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter your name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input
                            type="email"
                            className="form-control"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Phone</label>
                        <input
                            type="tel"
                            className="form-control"
                            placeholder="Enter your mobile number"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input
                            type="password"
                            className="form-control"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Confirm Password</label>
                        <input
                            type="password"
                            className="form-control"
                            placeholder="Confirm your password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Select Role</label>
                        <select
                        className="form-select"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        >
                            <option value="customer">Customer</option>
                            <option value="admin">Admin</option>
                            </select>
                    </div>

                    <button type="submit" className="btn btn-primary w-100">
                        SIGN UP
                    </button>

                    <p className="text-center mt-3 mb-0">
                        Already have an account? <Link to="/">Login</Link>
                    </p>

                </form>
            </div>
        </div>
    );
}

export default Signup;
