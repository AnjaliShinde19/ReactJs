import React, { Component } from "react";

export class ClassNamedExport extends Component {
    render() {
        return (
            <div>
                <h1>Named Class export - {this.props.message}</h1>
                <button onClick={() => {this.props.sendDataHandler('Class component has sent me')}}>Send Data to Parent</button>
            </div>
        )
    }
}

export class MockNamedExport extends Component {
    render() {
        return (<h1>Mock Named Export</h1>)
    }
}