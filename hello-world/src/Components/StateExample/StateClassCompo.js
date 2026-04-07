//State in class component (Setting/changing state in same component)

import React, { Component } from 'react'

class StateClassCompo extends Component {
    constructor() {
        super()
        this.state = {
            message: "Welcome Visitor (From Class)"
        }
    }

    //when define function to handle click event, code will be like this
    // changeMessage(){
    //     this.setState({
    //         message: "Thank you for subscribing."
    //     })
    // }

    //when define arrow function(this is called as class property), code will be like this
    changeMessage = () => {
        this.setState({
            message: "Thank you for subscribing."
        })
    }

    render() {
        return (
            <div>
                <h1>{this.state.message}</h1>
                {/* When define function to handle click event, code will be like this */}
                {/* <button onClick={() => this.changeMessage()}>Subscribe</button> */}


                {/* //when define arrow function(this is called as class property), code will be like this */}
                <button onClick={this.changeMessage}>Subscribe</button>
            </div>
        )
    }
}
export default StateClassCompo