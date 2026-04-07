//Mounting lifecycle methods in class component:-

import React, { Component } from "react";
import LifeCycleB from "./LifeCycleB";

class LifeCycleA extends Component {
    constructor() {
        super()
        this.state = {
            Message: "Anjali"
        }
        console.log("LifeCycleA constructor method")
    }

    changeState = () => {
        this.setState({
            Message: "Code Evolution"
        })
    }

    static getDerivedStateFromProps(props, state) {
        console.log("LifeCycleA getDerivedStateFromProps method")
        return null
    }

    //Update phase method
    shouldComponentUpdate() {
        console.log("LifeCycleA shouldComponentUpdate method")
        return true
    }
    //Update phase method
    getSnapshotBeforeUpdate(prevProp, prevState) {
        console.log("LifeCycleA getSnapshotBeforeUpdate method")
        return null
    }
    //Update phase method
    componentDidUpdate() {
        console.log("LifeCycleA componentDidUpdate method")
    }

    componentDidMount() {
        console.log("LifeCycleA componentDidMount method")
    }

    componentWillUnmount() {
        console.log("LifeCycleA componentWillUnmount method")
    }

    render() {
        console.log("LifeCycleA render method")
        return (
            <div>
                <h1>LifeCycle A</h1>
                <button onClick={this.changeState}>Change State</button>
                <div><LifeCycleB></LifeCycleB></div>
            </div>
        )
    }
}
export default LifeCycleA