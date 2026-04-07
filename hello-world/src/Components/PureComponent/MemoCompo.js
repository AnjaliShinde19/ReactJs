//Pure component feature of Function component
import react from "react";

const MemoCompo = ({ name }) => {
    console.log("Memo Functional render")
    return (
        <div>
            {name}
        </div>
    )
}
export default react.memo(MemoCompo)