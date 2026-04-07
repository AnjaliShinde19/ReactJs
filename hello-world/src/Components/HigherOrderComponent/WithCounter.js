//Higher order component
import react, { Component } from "react";

const UpdatedComponent = (OriginalComponent,IncrementNumber) => {
    class NewComponent extends react.Component {
        constructor(props) {
            super(props)
            this.state = {
                count: 0
            }
        }

        incrementCount = () => {
            this.setState({
                count: this.state.count + IncrementNumber
            })
        }

        render() {
            return <OriginalComponent
                count={this.state.count} incrementCount={this.incrementCount}
                {...this.props}
            />
        }
    }
    return NewComponent
}
export default UpdatedComponent
