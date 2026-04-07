//Mounting lifecycle methods in class component:-

import React, { Component } from "react";

class LifeCycleB extends Component {
    constructor() {
        super()
        this.state = {
            Message: ""
        }
        console.log("LifeCycleB constructor method")
    }
    static getDerivedStateFromProps() {
        console.log("LifeCycleB getDerivedStateFromProps method")
        return null
    }
    componentDidMount() {
        console.log("LifeCycleB componentDidMount method")
    }

    //Update phase method
    shouldComponentUpdate() {
        console.log("LifeCycleB shouldComponentUpdate method")
        return true
    }
    //Update phase method
    getSnapshotBeforeUpdate(prevProp, prevState) {
        console.log("LifeCycleB getSnapshotBeforeUpdate method")
        return null
    }
    //Update phase method
    componentDidUpdate() {
        console.log("LifeCycleB componentDidUpdate method")
    }

    componentWillUnmount() {
        console.log("LifeCycleB componentWillUnmount method")
    }

    render() {
        console.log("LifeCycleB render method")
        return (
            <div>
                <h1>LifeCycle B</h1>
            </div>
        )
    }
}
export default LifeCycleB