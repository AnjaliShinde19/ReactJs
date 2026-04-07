//Conditional rendering can be done in 4 ways

import React, { Component } from "react";

class UserGreeting extends Component {
    constructor() {
        super()
        this.state = {
            IsLoggedIn: true
        }
    }

    render() {
        //1. If else 
        // if (this.state.IsLoggedIn == true)
        //     return <div>Hello Anjali</div>
        // else
        //     return <div>Hello Guest</div>

        //2. Element variables
        // let message
        // if (this.state.IsLoggedIn)
        //     message = <div>Hello Anjali</div>
        // else
        //     message = <div>Hello Guest</div>
        // return <div>{message}</div>

        //3. ternary operator
        // return (
        //     this.state.IsLoggedIn ? <div>Hello Anjali</div> : <div>Hello Guest</div>
        // )

        //4. Short hand operator
        return(this.state.IsLoggedIn && <div>Hello Anjali</div> ) 
    }
}
export default UserGreeting