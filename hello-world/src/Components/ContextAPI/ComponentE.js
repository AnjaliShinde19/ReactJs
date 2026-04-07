import react, { Component } from "react";
import { UserConsumer } from "./userContext";

class ComponentE extends Component {
    render() {
        return (
            <UserConsumer>
                {
                    (passedName) => {
                        return <div>Hello {passedName}</div>
                    }
                }
            </UserConsumer>
        )
    }
}
export default ComponentE