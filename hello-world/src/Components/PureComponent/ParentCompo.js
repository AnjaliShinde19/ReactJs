//Parent Component
import { Component } from "react";
import RegularCompo from "./RegularCompo";
import PureCompo from "./PureCompo";
import MemoCompo from "./MemoCompo";

class ParentCompo extends Component {
    constructor() {
        super()
        this.state = {
            name: "Anjali"
        }
    }

    componentDidMount() {
        setInterval(() => {
            this.setState({
                name: "Anjali"
            })
        }, 2000)
    }

    render() {
        console.log('Parent Component render')
        return (
            <div>
                <h2>Parent Component</h2>
                {/* <PureCompo name={this.state.name} />
                <RegularCompo name={this.state.name} /> */}
 
                {/* <MemoCompo name={this.state.name} /> */}
            </div>
        )
    }
}
export default ParentCompo