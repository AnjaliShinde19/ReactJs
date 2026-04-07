import PropTypes from 'prop-types'

function UserData({name, age}){
    return(
        <div>
            <h1>This is UserData component</h1>
            <h1>{name} - {age}</h1>
        </div>
    )
}

UserData.propTypes = {
    name: PropTypes.string.isRequired,
    age: PropTypes.string.isRequired
}

export default UserData