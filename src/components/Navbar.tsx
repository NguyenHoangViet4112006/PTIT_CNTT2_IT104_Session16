import React from "react";

interface Props {
    toggleCart: () => void;
    cartCount: number;
}

export default class Navbar extends React.Component<Props> {
    render() {
        return (
        <nav style={{ background: "orange", padding: "10px", display: "flex", justifyContent: "space-between" }}>
            <div>
            <div>Trang chủ</div>
            <div>Danh sách sản phẩm</div>
            </div>
            <div style={{ position: "relative" }}>
            <button onClick={this.props.toggleCart} style={{ fontSize: "18px", cursor: "pointer" }}>
                🛒
            </button>
            {this.props.cartCount > 0 && (
                <span style={{
                position: "absolute",
                color: "white",
                padding: "2px 6px",
                fontSize: "12px"
                }}>
                {this.props.cartCount}
                </span>
            )}
            </div>
        </nav>
        );
    }
}