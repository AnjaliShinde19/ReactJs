//This is the start page
import { useNavigate } from 'react-router-dom';

function Login() {

    const navigate = useNavigate()
    const goToRegistration = () => {
        navigate('/Registration'); // Navigate to the '/Registration' path
    }

    const goToForgotPasswrod = () => {
        navigate('/ForgotPassword'); // Navigate to the '/ForgotPassword' path
    }

    return (
        <div className="col-md-6 bd-example border-0 mx-auto">
            <h2 className="text-primary">Login</h2>
            <form>

                <div className="mb-3">
                    <label htmlFor="txtEmailId" className="form-label">Email address</label>
                    <input type="email" className="form-control" id="txtEmailId" required  aria-errormessage='Email address is required' />
                </div>

                <div className="mb-3">
                    <label htmlFor="txtPassword" className="form-label">Password</label>
                    <input type="password" className="form-control" id="txtPassword" required />
                </div>
                <div className="mb-3 form-check">
                    <div className="float-left">
                        <input type="checkbox" className="form-check-input" id="chkRememberMe" />
                        <label className="form-check-label" htmlFor="chkRemberMe">Remember Me</label>
                    </div>
                    <div className="float-right">
                        <a className="text-primary anchorTag" onClick={goToForgotPasswrod}>Forgot Password</a>
                    </div>
                </div>
                <div className="mb-3">
                    <button type="submit" className="btn btn-primary">Login</button>
                </div>
                <div>
                    <label className="form-label">Don't have an account? </label>
                    <a onClick={goToRegistration} className="text-primary anchorTag">&nbsp;SignUp now</a>
                </div>
            </form>
        </div>
    )
}
export default Login