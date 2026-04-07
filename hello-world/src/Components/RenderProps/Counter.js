//Component which contains common code.
import react, { Component } from "react";

class Counter extends Component {
    constructor(props) {
        super(props)
        this.state = {
            count: 0
        }
    }

    IncrementCount = () => {
        this.setState({
            count: this.state.count + 1
        })
    }
    render() {
        return (
            <div>
                {this.props.render(this.state.count,this.IncrementCount)}
            </div>
        )
    }
}
export default Counter