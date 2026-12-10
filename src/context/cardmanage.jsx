
import { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

function CartProvider({ children }) {

    // Load previously saved cart from localStorage
    const [cart, setCart] = useState(() => {

        const savedCart = localStorage.getItem("cart");

        return savedCart ? JSON.parse(savedCart) : [];

    });

    // Save cart whenever cart changes
    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);


    // Add product to cart
    const addToCart = (selectedProduct) => {

        const existingProduct = cart.find(
            (item) => item._id === selectedProduct._id
        );

        if (existingProduct) {
            if (existingProduct.quantity >= selectedProduct.Stock) {
                alert("Available stock limit reached");
                return;
            }
            // setCart(cart.map((item) => {
            //     if (item._id === selectedProduct._id) {
            //         return {
            //             ...item,
            //             quantity: item.quantity + 1
            //         };
            //     }
            //     return item;

            // }));

        } else {
            if (selectedProduct.Stock <= 0) {
                alert("Product is out of stock");
                return;
            }
            setCart([
                ...cart,
                { ...selectedProduct, quantity: 1 }
            ]);
        }
    };

    // Increase quantity
    const increment = (id) => {
        setCart(cart.map((item) => {
            if (item._id === id) {
                if (item.quantity >= item.Stock) {
                    alert("Available stock limit reached");
                    return item;
                }
                return {
                    ...item,
                    quantity: item.quantity + 1
                };
            }
            return item;
        }));
    };

    // Decrease quantity
    const decrement = (id) => {
        setCart(cart.map((item) => {
            if (item._id === id) {
                return {
                    ...item,
                    quantity: item.quantity - 1
                };
            }
            return item;
        }).filter((item) => item.quantity > 0));
    };

    // Remove product
    const removeProduct = (id) => {
        setCart(cart.filter((item) => item._id !== id));
    };

    // Calculate grand total
    let grandTotal = 0;
    cart.forEach((item) => {
        grandTotal = grandTotal + (item.Price * item.quantity);
    });

    return (
        <CartContext.Provider
            value={{
                cart,
                setCart,
                addToCart,
                increment,
                decrement,
                removeProduct,
                grandTotal
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export default CartProvider;
