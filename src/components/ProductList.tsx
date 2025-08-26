import React from "react";
import ProductCard from "./ProductCard";

interface Product {
    id: number;
    name: string;
    price: number;

}
interface Props {
    onAddToCart: (product: Product) => void;
}
export default class ProductList extends React.Component<Props> {
    products: Product[] = [
        { id: 1, name: "Điện thoại Samsung Galaxy", price: 20000000},
        { id: 2, name: "Điện thoại Iphone14 Promax", price: 20500000},
        { id: 3, name: "Điện thoại Samsung Galaxy", price: 21000000},
        { id: 4, name: "Điện thoại Iphone11 Promax", price: 21500000},
        { id: 5, name: "Điện thoại Samsung Galaxy", price: 22000000},
        { id: 6, name: "Điện thoại Samsung Galaxy", price: 22500000},
        { id: 7, name: "Điện thoại Oppo A9", price: 23000000},
        { id: 8, name: "Điện thoại Oppo V5", price: 23500000},
    ];

    render() {
        return (
        <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "20px",
            padding: "20px"
        }}>
            {this.products.map((p) => (
            <ProductCard key={p.id} product={p} onAddToCart={this.props.onAddToCart} />
            ))}
        </div>
        );
    }
}