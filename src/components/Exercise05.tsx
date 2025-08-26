import React from "react";

interface State {
    name: string;
    email: string;
    age: string;
    error: string;
    submitted: boolean;
}

export default class UserForm extends React.Component<object, State> {
    constructor(props: object) {
        super(props);
        this.state = {
        name: "",
        email: "",
        age: "",
        error: "",
        submitted: false,
        };
    }
    handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        this.setState({ [name]: value } as unknown as Pick<State, keyof State>);
    };
    handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        const { name, email, age } = this.state;
        if (!email.includes("@")) {
        this.setState({ error: "Email không hợp lệ", submitted: false });
        return;
        }
        if (Number(age)< 0) {
        this.setState({ error: "Tuổi không được âm", submitted: false });
        return;
        }
        this.setState({ error: "", submitted: true });
    };

    handleReset = () => {
        this.setState({
        name: "",
        email: "",
        age: "",
        error: "",
        submitted: false,
        });
    };

    render() {
        return (
        <div>
            <h2>Nhập thông tin người dùng</h2>
            <form onSubmit={this.handleSubmit}>
            <div>
                <label>Tên: </label>
                <input
                type="text"
                name="name"
                value={this.state.name}
                onChange={this.handleChange}
                />
            </div>
            <div>
                <label>Email: </label>
                <input
                type="text"
                name="email"
                value={this.state.email}
                onChange={this.handleChange}
                />
            </div>
            <div>
                <label>Tuổi: </label>
                <input
                type="number"
                name="age"
                value={this.state.age}
                onChange={this.handleChange}
                />
            </div>

            <button type="submit">Gửi</button>
            <button type="button" onClick={this.handleReset}>
                Xóa tất cả
            </button>
            </form>
            {this.state.error && <p style={{ color: "red" }}>{this.state.error}</p>}
            {this.state.submitted && (
            <div>
                <h3>Thông tin đã nhập:</h3>
                <p>Tên: {this.state.name}</p>
                <p>Email: {this.state.email}</p>
                <p>Tuổi: {this.state.age}</p>
            </div>
            )}
        </div>
        );
    }
}