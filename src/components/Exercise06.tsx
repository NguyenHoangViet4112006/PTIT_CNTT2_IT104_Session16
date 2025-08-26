import React from "react";

interface State {
    isDarkMode: boolean;
}
export default class ThemeSwitcher extends React.Component<object, State> {
    constructor(props: object) {
        super(props);
        this.state = {
        isDarkMode: false,
        };
    }
    toggleTheme = () => {
        this.setState({ isDarkMode: !this.state.isDarkMode });
    };
    render() {
        const { isDarkMode } = this.state;
        const themeStyle = {
            backgroundColor: isDarkMode ? "#222" : "#fff",
            color: isDarkMode ? "#fff" : "#000",
            display: "flex",
        };
        return (
        <div style={themeStyle}>
            <div>
            {isDarkMode ? "Chế độ Tối đang bật" : "Chế độ Sáng đang bật"}
            </div>
            <button onClick={this.toggleTheme}>Chuyển theme</button>
        </div>
        );
    }
}