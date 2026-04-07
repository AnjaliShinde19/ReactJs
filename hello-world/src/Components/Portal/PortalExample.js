//Portal example:- This component will be added outside the id=root div.
import react, { Component } from "react";
import ReactDom from "react-dom"

class PortalExample extends Component {
    render() {
        return ReactDom.createPortal(
            (
                <div>
                    <h1>Portal example</h1>
                    <h2>This is rendered inside 'portal-root' div</h2>
                </div>
            ), document.getElementById('portal-root')
        )
    }
}
export default PortalExample