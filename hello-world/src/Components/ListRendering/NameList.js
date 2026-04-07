//List rendering

function NameList() {
    // const names = ["Bruce", "Clerk", "Diana"]

    const persons = [
        { id: 1, name: "Bruce", age: 30, skill: "React" },
        { id: 2, name: "Diana", age: 25, skill: "Angular" },
        { id: 3, name: "Clark", age: 28, skill: "Vue" }
    ]

    const personList = persons.map(person => 
        <h2 key={person.id}>I am {person.name}. I am {person.age} years old. I know {person.skill}</h2>
    )

    return (
        <div>
            {/* old way <h2>{names[0]}</h2> <h2>{names[1]}</h2> <h2>{names[2]}</h2> */}
            {/* { names.map((name) => (<h2>{name}</h2>)) } */}
            {personList}
        </div>
    )
}
export default NameList