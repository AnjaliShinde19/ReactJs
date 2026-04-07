//Class component which use axios to make a get request

import react, { Component } from "react";
import axios from 'axios';

class GetPostList extends Component {
    constructor(props) {
        super(props)

        this.state = {
            posts: [],
            errorMessage: ''
        }
    }

    componentDidMount() {
        axios.get('https://jsonplaceholder.typicode.com/posts')
            .then(response => {
                this.setState({ posts: response.data })
            })
            .catch(error => {
                this.setState({
                    errorMessage: 'Error retreiving data'
                })
            })
    }
    render() {
        const { posts, errorMessage } = this.state
        return (
            <div>
                <h1>List of Posts</h1>
                {
                    posts.length ?
                        posts.map(post => <div key={post.id}>{post.title}</div>) :
                        null
                }
                {
                    errorMessage ? <div>{errorMessage}</div> : null
                }
            </div>
        )
    }
}
export default GetPostList