//Destructuring properties in Class component

import React, { Component } from "react";

class Destruct_ClassCompo extends Component {
    render() 
    {
        const {name,heroname} = this.props
        return (
            <div>
                 <h1>Welcome {name} A.K.A {heroname} </h1>
            </div>
        )
    }
}

export default Destruct_ClassCompo