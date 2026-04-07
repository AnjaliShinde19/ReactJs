//Forgot Password page
import { useNavigate } from 'react-router-dom';

function ForgotPassword() {

    const navigate = useNavigate()
    const goToLogin = () => {
        navigate('/'); // Navigate to the '/Login' path
    }

    return (
        <div className="col-md-6 bd-example border-0 mx-auto">
            <h2 className="text-primary text-center">Forgot Password?</h2>
            <div className='text-center'>
                <label className="form-label">Remember your password?</label>
                <a onClick={goToLogin} className="text-primary anchorTag">&nbsp;Login here</a>
            </div>
            <form>
                <div className="mb-3">
                    <label htmlFor="txtEmailId" className="form-label">Email address</label>
                    <input type="email" className="form-control" id="txtEmailId" required />
                </div>
                <div className="mb-3">
                    <button type="submit" className="btn btn-primary">Reset Password</button>
                </div>
            </form>
        </div>
    )
}
export default ForgotPassword