//Regular component
import { Component } from "react";

class RegularCompo extends Component {
    render() {
        console.log('Regular component render')
        return (
            <div>
                <h2>Regular component - {this.props.name}</h2>
            </div>
        )
    }
}
export default RegularCompo