//Parent component for ForwardRef_Input.js
import react, { Component } from "react";
import ForwardRef_Input from "./ForwardRef_Input";

class ForwardRef_InputParent extends Component {
    constructor(props) {
        super(props)
        this.inputRef = react.createRef()
    }

    clickHandler = () => {
        this.inputRef.current.focus()
    }

    render() {
        return (
            <div>
                <ForwardRef_Input ref={this.inputRef} />
                <button onClick={this.clickHandler}>Focus Input</button>
            </div>
        )
    }
}
export default ForwardRef_InputParent