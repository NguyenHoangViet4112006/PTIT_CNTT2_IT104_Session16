import React from "react";

interface State {
    subjects: string[];
}

export default class SubjectList extends React.Component<object, State> {
    constructor(props: object) {
        super(props);
        this.state = {
        subjects: ["Toán", "Văn", "Anh", "Hóa", "Sinh"],
        };
    }
    render() {
        return (
        <div>
            <h2>Danh sách môn học</h2>
            <ul>
            {this.state.subjects.map((subject, index) => (<li key={index}>{subject}</li>))}
            </ul>
        </div>
        );
    }
}