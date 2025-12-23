import axios from 'axios';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Styles/Login.css';

const Register = () => {
  let [state, setState] = useState({
    username: '',
    phone: '',
    email: '',
    password: '',
  });
  let navigate = useNavigate();

  const handleChange = (e) => {
    setState({ ...state, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // prevent page refresh
    let { username, phone, email, password } = state;
    let payload = { username, phone, email, password };

    try {
      // ✅ Always post to /users
      await axios.post('http://localhost:5120/users', payload);
      alert('User registered successfully ✅');
      navigate('/'); // redirect to login
    } catch (err) {
      console.error('Error submitting form:', err);
      alert('Something went wrong ❌');
    }
  };

  return (
    <div className="registerPage">
      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input type="text" name="username" required onChange={handleChange} />
        <br />

        <label>Phone no</label>
        <input
          type="tel"
          name="phone"
          required
          maxLength={10}
          onChange={handleChange}
        />
        <br />

        <label>Email</label>
        <input type="email" name="email" required onChange={handleChange} />
        <br />

        <label>Password</label>
        <input
          type="password"
          name="password"
          required
          onChange={handleChange}
        />
        <br />

        <Link to="/">
          <h6>Already have an account?</h6>
        </Link>
        <input type="submit" value="SUBMIT" />
      </form>
    </div>
  );
};

export default Register;
