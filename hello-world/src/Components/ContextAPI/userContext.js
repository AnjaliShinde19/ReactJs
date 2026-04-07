//Create usercontext
import react from "react";

const UserContext = react.createContext() //react.createContext("Code Evolution") --> providing default value example
const UserProvider = UserContext.Provider
const UserConsumer = UserContext.Consumer

export { UserProvider, UserConsumer }
export default UserContext
