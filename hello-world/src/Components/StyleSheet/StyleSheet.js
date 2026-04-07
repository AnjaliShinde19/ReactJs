//Stylesheet example
import React from 'react'
import './StyleSheet.css'

const Stylesheet = (props) => {
    let classname = props.primary ? 'primary' : ''
    return (
        <div>
            <h1 className={`${classname} font-xl`}>This is StyleSheet example</h1>
        </div>
    )
}
export default Stylesheet