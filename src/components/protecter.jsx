import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, allowedRole }) {

    const storedUser = localStorage.getItem("loggedInUser");

    // If no user is available, go to Login
    if (!storedUser) {
        return <Navigate to="/" replace />;
    }

    const loggedInUser = JSON.parse(storedUser);

    // Check whether the user's role is allowed
    if (!allowedRole.includes(loggedInUser.role)) {
        return <Navigate to="/products" replace />;
    }

    return children;
}

export default ProtectedRoute;
