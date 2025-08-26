import React from "react";

interface Product {
    id: number;
    name: string;
    price: number;
    image: string;
}

interface Props {
    product: Product;
    onAddToCart: (product: Product) => void;
}

export default class ProductCard extends React.Component<Props> {
    render() {
        const { product, onAddToCart } = this.props;
        return (
        <div style={{
            borderRadius: "8px",
            padding: "10px",
            textAlign: "center",
            background: "white",
            color: "black"
        }}>
            <h3 style={{ fontSize: "16px" }}>{product.name}</h3>
            <p style={{ color: "red", fontWeight: "bold" }}>
            {product.price.toLocaleString()} đ
            </p>
            <button
            onClick={() => onAddToCart(product)}
            style={{ background: "blue", color: "white", border: "none", padding: "8px 12px", cursor: "pointer" }}
            >
            Thêm vào giỏ hàng
            </button>
        </div>
        );
    }
}