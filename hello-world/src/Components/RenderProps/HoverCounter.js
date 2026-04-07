import React, { Component } from 'react'

export class HoverCounter extends Component {
    render() {
        const { count, IncrementCount } = this.props
        return (
            <div>
                <h1 onMouseOver={IncrementCount}>Hoverd {count} times</h1>
            </div>
        )
    }
}
export default HoverCounter