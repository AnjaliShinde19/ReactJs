//Child component for Forward ref
import react from "react"

const ForwardRef_Input = react.forwardRef((props, ref) => {
    return (
        <div>
            <input ref={ref} />
        </div>
    )
})
export default ForwardRef_Input