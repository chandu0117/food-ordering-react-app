import React, { useState } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import './Styles/Login.css';
import axios from 'axios';
import PersonAddIcon from '@mui/icons-material/PersonAdd';

const Login = () => {
  let [credentials, setCredentials] = useState({
    username: '',
    password: '',
  });
  let [error, setError] = useState('');
  let navigate = useNavigate();

  let handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials({ ...credentials, [name]: value });
  };

  let handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let response = await axios.get(
        `http://localhost:5120/users?username=${credentials.username}&password=${credentials.password}`
      );

      if (response.data.length > 0) {
        localStorage.setItem('user', JSON.stringify(response.data[0]));
        navigate('/home'); // success
      } else {
        setError('Invalid username or password');
      }
    } catch (error) {
      console.error('Error fetching users:', error);
      setError('Something went wrong. Please try again later.');
    }
  };

  return (
    <div className="LoginPage">
      <nav className="navBar">
        <div>
          <Link to="register" className="reg" title="New User">
            <PersonAddIcon />
          </Link>
        </div>
      </nav>

      <div className="userInput">
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <label>Username</label>
          <input type="text" name="username" required onChange={handleChange} />
          <br />
          <label>Password</label>
          <input
            type="password"
            name="password"
            required
            onChange={handleChange}
          />
          <br />
          <Link to="forget">
            <h6>Forget Password</h6>
          </Link>
          <input type="submit" value="LOGIN" />
        </form>
      </div>

      <div>
        <Outlet />
      </div>
    </div>
  );
};

export default Login;
