//State in class component

import React, { Component } from 'react'

class CounterCompo extends Component {

    constructor() {
        super()
        this.state = { count: 0 }
    }

    Increment() {
        // this.setState({
        //     count: this.state.count + 1
        // }, 
        // () => {console.log(this.state.count)})

        this.setState((prevState) => ({
            count: prevState.count + 1
        }))

    }
    

    //For performance multiple setstate methods are merged with single setstate method. so use prevState for this
    IncrementFive() {
        this.Increment()
        this.Increment()
        this.Increment()
        this.Increment()
        this.Increment()
    }

    render() {
        return (
            <div>
                <h1>Count = {this.state.count}</h1>
                <button onClick={() => this.IncrementFive()}>Increment</button>
            </div>
        )
    }
}

export default CounterCompo
