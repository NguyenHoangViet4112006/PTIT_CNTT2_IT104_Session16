import React from "react";

interface State {
    isLoggedIn: boolean;
}

export default class LoginStatus extends React.Component<object, State> {
    constructor(props: object) {
        super(props);
        this.state = { isLoggedIn: false };
    }

    toggleLogin = () => {this.setState({ isLoggedIn: !this.state.isLoggedIn });
        };

    render() {
        let content;
        if (this.state.isLoggedIn) {
        content = (
            <div>
            <p>Xin chào, User!</p>
            <button onClick={this.toggleLogin}>Đăng xuất</button>
            </div>
        );
        } else {
            content = (
                <div>
                <p>Vui lòng đăng nhập để tiếp tục.</p>
                <button onClick={this.toggleLogin}>Đăng nhập</button>
                </div>
        );
        }

        return <div>{content}</div>;
    }
}