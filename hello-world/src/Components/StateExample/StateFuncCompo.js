//State in Function component (Setting/changing state in same component)
//NOTE:- YOu can not change the value of message as re-rendering is not supported in function component.
// this is the drawback of function component, as the use of class component came in picture. 

const StateFuncCompo = () => {
    let message = "Welcome Visitor (From Function)"

    const changeMessage = () =>
    {
        console.log("change called")
        message = "Thank you for subscribing."
    }

    return (
        <div>
            <h1>{message}</h1>
            <button onClick={changeMessage}>Subscribe</button>
        </div>
    )
}
export default StateFuncCompo