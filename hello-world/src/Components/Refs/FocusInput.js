//This is a parent component for 'Input.js' child component. 
// This will import child component and call its InputFocus() method on button click
import react, { Component } from "react";
import Input from "./Input";

class FocusInput extends Component {
    constructor(props) {
        super(props)
        this.ComponentRef = react.createRef()
    }

    clickHandler = () => {
        //call InputFocus() method of child component 'Input.js'
        this.ComponentRef.current.InputFocus()
    }
    render() {
        return (
            <div>
                <Input ref={this.ComponentRef} />
                <button onClick={this.clickHandler}>Focus Input</button>
            </div>
        )
    }
}
export default FocusInput