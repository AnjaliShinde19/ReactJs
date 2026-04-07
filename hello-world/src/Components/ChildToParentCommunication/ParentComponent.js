import React, { Component } from "react";
import ChildComponent from "./ChildComponent";

class ParentComponent extends Component {

    constructor() {
        super()
        this.state = {
            parentName: "Parent"
        }
    }

    greetParent = (childName) => {
        alert(`Hello ${this.state.parentName} from ${childName}`)
    }

    render() {
        return (
            <div>
                <h2>This is parent Component</h2>
                <ChildComponent greetHandler={this.greetParent} />
            </div>
        )
    }
}
export default ParentComponent