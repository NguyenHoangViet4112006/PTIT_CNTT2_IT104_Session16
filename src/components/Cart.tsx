import React from "react";

interface CartItem {
    id: number;
    name: string;
    price: number;
    image: string;
    quantity: number;
}

interface Props {
    cart: CartItem[];
    updateQuantity: (id: number, change: number) => void;
    removeItem: (id: number) => void;
}

export default class Cart extends React.Component<Props> {
    render() {
        const total = this.props.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

        return (
        <div style={{
            position: "absolute",
            right: "20px",
            top: "60px",
            background: "black",
            color: "white",
            padding: "20px",
            width: "350px",
            borderRadius: "8px"
        }}>
            <h3>Cart</h3>
            <hr />
            {this.props.cart.length === 0 ? (
            <p>Giỏ hàng trống</p>
            ) : (
            this.props.cart.map((item) => (
                <div key={item.id} style={{ display: "flex", alignItems: "center", marginBottom: "10px" }}>
                <div style={{ flex: 1 }}>
                    <p>{item.name}</p>
                    <p>{item.price.toLocaleString()} đ</p>
                </div>
                <button onClick={() => this.props.updateQuantity(item.id, +1)}>+</button>
                <span style={{ margin: "0 8px" }}>{item.quantity}</span>
                <button onClick={() => this.props.updateQuantity(item.id, -1)}>-</button>
                <button onClick={() => this.props.removeItem(item.id)} style={{ marginLeft: "8px" }}>🗑</button>
                </div>
            ))
            )}
            <hr />
            <p><b>Tổng tiền:</b> {total.toLocaleString()} đ</p>
        </div>
        );
    }
}