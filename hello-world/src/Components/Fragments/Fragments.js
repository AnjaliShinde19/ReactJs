//Fragments example to return multiple child nodes(Elements) without the enclosing single parent (<div>) node.
import React from "react"

const Fragments = () => {
    return (
        <React.Fragment>
            <h1>This is Fragments example</h1>
            <h2>I am second node</h2> {/* This is not allowed as single element(Dom) can be returned in React. */}
                                      {/* so wrap all child nodes with  */}
        </React.Fragment>
    )
}
export default Fragments