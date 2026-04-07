//Refs example:- refer dom elements
import react, { Component } from "react";

class RefsExample extends Component {
    constructor(props) {
        super(props)

        //Method 1:-
        //this.inputRef = react.createRef()

        //Method 2:- This is old way called as Callback ref
        this.cbRef = null
        this.setCbRef = (element) => {
            this.cbRef = element
        }
    }

    clickHandler = () => {
        alert(this.inputRef.current.value)
    }

    componentDidMount() {
        //this.inputRef.current.focus() //Method 1

        //Method 2
        if (this.cbRef) {
            this.cbRef.focus()
        }
    }

    render() {
        return (
            <div>
                {/* <input ref={this.inputRef}></input>
                <button onClick={this.clickHandler}>Get Data</button> */}

                <input ref={this.setCbRef}></input>
            </div>
        )
    }
}
export default RefsExample