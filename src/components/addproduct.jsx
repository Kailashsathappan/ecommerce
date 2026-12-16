import { useState } from "react";
import URL from "./backendurl";
import { useNavigate } from "react-router-dom";

function Addproduct() {

    const [productname, setProductname] = useState("");
    const [price, setPrice] = useState("");
    const [stock, setStock] = useState("");
    const [category, setCategory] = useState("");
    const [imageurl, setImageurl] = useState("");
    const [message, setMessage] = useState("");

    const addprodt = async (e) => {
        e.preventDefault();

        const addprodts = {
            PRODUCTNAME: productname,
            PRICE: price,
            STOCK: stock,
            CATEGORY: category,
            IMAGEURL: imageurl,
        };
        try{
            const response = await URL.post("/ecommerce/addproduct", addprodts , { withCredentials: true });
            setMessage(response.data.message);
            
            setProductname("");
            setPrice("");
            setStock("");
            setCategory("");
            setImageurl("");
        }
        catch (error) {
            console.log("Error adding product:", error);
            setMessage(error.response?.data?.message || "Failed to add product")
        }
    };
    const clearform = () =>{
            setProductname("");
            setPrice("");
            setStock("");
            setCategory("");
            setImageurl("");
        }

        const navigate = useNavigate();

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
                   All Product
                </button>

                <button
                    className="btn btn-danger"
                    onClick={handleLogout}
                >
                    Logout
                </button>
            </div>

            <div className="row justify-content-center">
                <div className="col-md-8 col-lg-6">

                    <div className="card shadow border-0 rounded-4">

                        <div className="card-header bg-primary text-white text-center py-3">
                            <h3 className="mb-1">Add New Product</h3>
                            <p className="mb-0">Enter product details</p>
                        </div>

                        <div className="card-body p-4">

                            <form onSubmit={addprodt}>

                                <div className="mb-3">
                                    <label className="form-label fw-semibold">
                                        Product Name
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Enter product name"
                                        value={productname}
                                        onChange={(e) => setProductname(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="row">

                                    <div className="col-md-6 mb-3">
                                        <label className="form-label fw-semibold">
                                            Price (₹)
                                        </label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            placeholder="Enter price"
                                            value={price}
                                            onChange={(e) => setPrice(e.target.value)}
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6 mb-3">
                                        <label className="form-label fw-semibold">
                                            Stock
                                        </label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            placeholder="Enter stock quantity"
                                            value={stock}
                                            onChange={(e) => setStock(e.target.value)}
                                            required
                                        />
                                    </div>

                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-semibold">
                                        Category
                                    </label>
                                    <select
                                        className="form-select"
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                        required
                                    >
                                        <option value="">Select Category</option>
                                        <option value="Snacks">Snacks</option>
                                        <option value="Food">Food</option>
                                        <option value="Beverages">Beverages</option>
                                        <option value="Groceries">Groceries</option>
                                        <option value="Personal Care">Personal Care</option>
                                    </select>
                                </div>

                                <div className="mb-4">
                                    <label className="form-label fw-semibold">
                                        Image URL
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Enter product image URL"
                                        value={imageurl}
                                        onChange={(e) => setImageurl(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="d-flex gap-2">

                                    <button
                                        type="submit"
                                        className="btn btn-primary w-50"
                                    >
                                        ADD PRODUCT
                                    </button>

                                    <button
                                        type="button"
                                        className="btn btn-outline-secondary w-50"
                                        onClick = { clearform }
                                    >
                                        CLEAR
                                    </button>

                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Addproduct;
