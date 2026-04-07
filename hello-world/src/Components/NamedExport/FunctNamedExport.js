//Named export in function component

export const FunctNamedExport = (props) => {
    return(
        <div>
            <h1>Named Function export - {props.greeting}</h1>
            <button onClick={() => {props.sendDataHandler('I am child data')}}>Send Data to Parent</button>
        </div>
    )
}