//Input (Child) component.
import react, { Component } from "react";

class Input extends Component {
    constructor(props) {
        super(props)
        this.inputRef = react.createRef()
    }

    InputFocus() {
        this.inputRef.current.focus()
    }

    render() {
        return (
            <input ref={this.inputRef} />
        )
    }
}
export default Input