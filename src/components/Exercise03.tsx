import React from "react";

export default class ButtonList extends React.Component<object> {
    render() {
        return (
        <div>
            <style>
            {`
                .btn {
                    margin: 5px;
                    color: white;
                }
                .primary { background: #007bff; }
                .secondary { background: #6c757d; }
                .success { background: #28a745; }
                .warning { background: #ffc107; color: black; }
                .danger { background: #dc3545; }
                .info { background: #17a2b8; }
                .light { background: #f8f9fa; color: black; border: 1px solid #ccc; }
                .dark { background: #343a40; }
                .link { background: transparent; color: #007bff; text-decoration: underline; }
            `}
            </style>
            <button className="btn primary">Primary</button>
            <button className="btn secondary">Secondary</button>
            <button className="btn success">Success</button>
            <button className="btn warning">Warning</button>
            <button className="btn danger">Danger</button>
            <button className="btn info">Info</button>
            <button className="btn light">Light</button>
            <button className="btn dark">Dark</button>
            <button className="btn link">Link</button>
            </div>
        );
    }
}