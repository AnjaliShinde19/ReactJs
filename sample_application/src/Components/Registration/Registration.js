//Registration page
import { useNavigate } from 'react-router-dom';

function Registration() {

    const navigate = useNavigate()
    const goToLogin = () => {
        navigate('/'); // Navigate to the '/Login' path
    }

    return (
        <div className="col-md-9 bd-example border-0 mx-auto">
            <h2 className="text-primary">Registration</h2>
            <form>
                <div className="mb-3">
                    <label htmlFor="txtUserName" className="form-label">UserName</label>
                    <input type="text" className="form-control" id="txtUserName" required />
                </div>
                <div className="mb-3">
                    <label htmlFor="txtEmailId" className="form-label">Email address</label>
                    <input type="email" className="form-control" id="txtEmailId" required />
                </div>
                <div className="mb-3">
                    <label htmlFor="txtPassword" className="form-label">Password</label>
                    <input type="password" className="form-control" id="txtPassword" required />
                </div>
                <div className="mb-3">
                    <label htmlFor="txtConfirmPassword" className="form-label">Confirm Password</label>
                    <input type="password" className="form-control" id="txtConfirmPassword" required />
                </div>
                <div className="mb-3">
                    <button type="submit" className="btn btn-primary">Register Now</button>
                </div>
                <div>
                    <label className="form-label">Already have an account?</label>
                    <a onClick={goToLogin} className="text-primary anchorTag">&nbsp;Login now</a>
                </div>
            </form>
        </div>
    )
}
export default Registration
