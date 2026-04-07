//this component throws error
import react, { Component } from "react";

class HeroName extends Component {
    render() {
        if (this.props.heroName == "Joker") {
            throw new Error("Not a Hero")
        }

        return (
            <div>
                <h1> {this.props.heroName}</h1>
            </div>
        )
    }
}
export default HeroName