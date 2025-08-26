import React from "react";
import Navbar from "./Navbar";
import ProductList from "./ProductList";
import Cart from "./Cart";

interface Product {
    id: number;
    name: string;
    price: number;
    image: string;
}

interface CartItem extends Product {
    quantity: number;
}

interface State {
    isCartOpen: boolean;
    cart: CartItem[];
}

export default class Shop extends React.Component<object, State> {
    constructor(props: object) {
        super(props);
        this.state = {
        isCartOpen: false,
        cart: [],
        };
    }

    toggleCart = () => {
        this.setState({ isCartOpen: !this.state.isCartOpen });
    };

    addToCart = (product: Product) => {
        this.setState((prevState) => {
        const existingItem = prevState.cart.find((item) => item.id === product.id);
        if (existingItem) {
            return {
            cart: prevState.cart.map((item) =>
                item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
            ),
            };
        }
        return { cart: [...prevState.cart, { ...product, quantity: 1 }] };
        });
    };

    updateQuantity = (id: number, change: number) => {
        this.setState((prevState) => ({
        cart: prevState.cart.map((item) =>
            item.id === id ? { ...item, quantity: Math.max(item.quantity + change, 1) } : item
        ),
        }));
    };

    removeItem = (id: number) => {
        this.setState((prevState) => ({
        cart: prevState.cart.filter((item) => item.id !== id),
        }));
    };

    render() {
        return (
        <div>
            <Navbar toggleCart={this.toggleCart} cartCount={this.state.cart.length} />
            <ProductList onAddToCart={this.addToCart} />
            {this.state.isCartOpen && (
            <Cart
                cart={this.state.cart}
                updateQuantity={this.updateQuantity}
                removeItem={this.removeItem}
            />
            )}
        </div>
        );
    }
}