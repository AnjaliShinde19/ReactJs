//Bind click event handler to button in class component

import React, { Component } from "react";

class ClickEvent extends Component {

    constructor() {
        super()
        this.state = {
            Message: "Hello"
        }
        //Solution 3:- this.clickHandler = this.clickHandler.bind(this)
    }

    //ISSUE:- 1. This code is giving error 'Cannot read properties of undefined (reading 'setState')'
    // clickHandler() {
    //     this.setState({
    //         Message: "GoodBye!"
    //     })
    //     console.log(this) //2. 'this' is undefined here. so event binding is necessary in class compo. 
    //     // for this there are 3 solutions
    // }

    //Solution. 1. Bind() :- onClick={this.clickHandler.bind(this)}
    // 2. Arrow function :- onClick={() => {this.clickHandler()}}
    // 3. Binding the event handler in contructor instead of render:- onClick={this.clickHandler}
    // 4. Arrow fucntion as class property:- 

    clickHandler = () => {
        this.setState({
            Message: "GoodBye!"
        })
    }

    render() {
        return (
            <div>
                <h1>{this.state.Message}</h1>
                <button onClick={this.clickHandler}>Click Me</button>
            </div>
        )
    }
}
export default ClickEvent