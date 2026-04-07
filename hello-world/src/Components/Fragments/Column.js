import React from "react"

const Column = () => {
    return (
        //Wrapped all child nodes with single parent node  <React.Fragment> instead of <div>
        <React.Fragment>
            <td>Anjali</td>
            <td>React Js</td>
        </React.Fragment>
    )
}
export default Column