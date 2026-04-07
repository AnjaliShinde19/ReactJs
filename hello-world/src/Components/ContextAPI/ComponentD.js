import react, { Component } from "react";
import ComponentE from "./ComponentE";
import UserContext from "./userContext";

class ComponentD extends Component {
    static contextType = UserContext
    render() {
        return (
            <div>
                <h2>Component D context {this.context}</h2>
                <ComponentE />
            </div>
        )
    }
}
// ComponentD.contextType = UserContext
export default ComponentD