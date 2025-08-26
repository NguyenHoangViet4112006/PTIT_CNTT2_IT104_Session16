import React from "react";
export default class ClickCounter extends React.Component<object, { count: number }> {
    constructor(props: object) {
        super(props);
        this.state = { count: 0 };
    }
    handleClick = () => {
        this.setState({ count: this.state.count + 1 });
    };
    render() {
        return (
        <div>
            <div>{this.state.count}</div>
            <button onClick={this.handleClick}>Click</button>
        </div>
        );
    }
}