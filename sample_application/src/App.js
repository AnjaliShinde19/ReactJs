import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
// import { useRoutes } from 'react-router-dom';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

import Login from './Components/Login/Login';
import Registration from './Components/Registration/Registration';
import ForgotPassword from './Components/ForgotPassword/ForgotPassword';
// import Home from './Components/Home/Home';

function App() {
  return (
    <div className='container'>

      {/* --------------------------------- Navigation using Button click ---------------------------------------- */}
      <BrowserRouter>
        <Routes>
          <Route path='' element={<Login></Login>}></Route>
          <Route path='/login' element={<Login></Login>}></Route>
          <Route path='/registration' element={<Registration></Registration>}></Route>
          <Route path='/forgotPassword' element={<ForgotPassword></ForgotPassword>}></Route>
        </Routes>
      </BrowserRouter>

      {/* ------------------------------------------navigation using tabs---------------------------------------- */}
      {/* <BrowserRouter> */}
      {/* <div>
          <ul className="navUl">
            <li><NavLink to='/login'>Login</NavLink></li>
            <li><NavLink to='/registration'>Registration</NavLink></li>
            <li> <NavLink to='/forgotPassword'>Forgot Password</NavLink></li>
            <li><NavLink to='/home'>Home</NavLink></li>
          </ul>
        </div> */}
      {/* <Routes>
          <Route path='' element={<Login></Login>}></Route>
          <Route path='/registration' element={<Registration></Registration>}></Route>
          <Route path='/forgotPassword' element={<ForgotPassword></ForgotPassword>}></Route>
          <Route path='/home' element={<Home></Home>}></Route>
        </Routes> */}
      {/* </BrowserRouter> */}

    </div >
  );
}

export default App;
