//Destructuring properties in function component

// const Destruct_FunctCompo = ({name,heroname}) => 1st way
const Destruct_FunctCompo = (props) =>
{
    const { name, heroname } = props //2nd way
    return (
        <div>
            <h1>Hello {name} A.K.A {heroname} </h1>
        </div>
    )
}
export default Destruct_FunctCompo