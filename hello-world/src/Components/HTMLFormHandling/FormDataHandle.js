//Form elements values controlled by react are called as 'Controlled components'

import { Component } from "react";

class FormDataHandle extends Component {

    constructor() {
        super()
        this.state = {
            username: '',
            Comments: '',
            Topic: 'react'
        }
    }

    handleUserNameChange = (event) => {
        this.setState({
            username: event.target.value
        })
    }
    handleCommentsChange = (event) => {
        this.setState({
            Comments: event.target.value
        })
    }
    handleTopicChange = (event) => {
        this.setState({
            Topic: event.target.value
        })
    }

    HandleFormSubmit = (event) => {
        alert(`${this.state.username} ${this.state.Comments} ${this.state.Topic}`)
        event.preventDefault()
    }

    render() {
        const { username, Comments, Topic } = this.state
        return (
            <form onSubmit={this.HandleFormSubmit}>
                <div>
                    <label><b>UserName</b></label>
                    <input type="text" value={username} onChange={this.handleUserNameChange} ></input>
                </div>
                <br></br>
                <div>
                    <label><b>Comments</b></label>
                    <textarea value={Comments} onChange={this.handleCommentsChange} ></textarea>
                </div>
                <br></br>
                <div>
                    <label><b>Topic</b></label>
                    <select value={Topic} onChange={this.handleTopicChange}>
                        <option value="React">React</option>
                        <option value="Angular">Angular</option>
                        <option value="Vue">Vue</option>
                    </select>
                </div>
                <br></br>
                <div>
                    <button type="submit">Submit</button>
                </div>
            </form >
        )
    }
}
export default FormDataHandle

