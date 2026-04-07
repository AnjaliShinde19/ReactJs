//Pure Component
import { PureComponent } from "react";

class PureCompo extends PureComponent {
    render() {
        console.log('Pure component render')
        return (
            <div>
                <h2>Pure component - {this.props.name}</h2>
            </div>
        )
    }
}
export default PureCompo