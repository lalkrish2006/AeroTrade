import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Signup = () => {
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState({
    email: "",
    password: "",
    username: "",
  });
  const { email, password, username } = inputValue;
  
  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setInputValue({
      ...inputValue,
      [name]: value,
    });
  };

  const handleError = (err) =>
    toast.error(err, {
      position: "bottom-left",
    });
  const handleSuccess = (msg) =>
    toast.success(msg, {
      position: "bottom-right",
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        "http://localhost:3002/signup",
        {
          ...inputValue,
        },
        { withCredentials: true }
      );
      const { success, message } = data;
      if (success) {
        handleSuccess(message);
        setTimeout(() => {
          navigate("/login");
        }, 1000);
      } else {
        handleError(message);
      }
    } catch (error) {
      console.log(error);
    }
    setInputValue({
      ...inputValue,
      email: "",
      password: "",
      username: "",
    });
  };

  return (
    <div className="container mt-5 mb-5 p-5">
      <div className="row border-bottom pb-5 mb-5">
        <div className="col-6 text-center">
          <img src="media/images/pricingEquity.svg" alt="Signup" style={{ width: "80%" }} />
        </div>
        <div className="col-6 p-5">
          <h2 className="fs-2 mb-4">Signup now</h2>
          <p className="text-muted">Or track your existing application.</p>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <input type="text" name="username" value={username} placeholder="Username" onChange={handleOnChange} className="form-control py-2" />
            </div>
            <div className="mb-3">
              <input type="email" name="email" value={email} placeholder="Email" onChange={handleOnChange} className="form-control py-2" />
            </div>
            <div className="mb-4">
              <input type="password" name="password" value={password} placeholder="Password" onChange={handleOnChange} className="form-control py-2" />
            </div>
            <button type="submit" className="btn btn-primary w-100 py-2 fw-bold" style={{backgroundColor: '#387ed1', border: 'none'}}>Continue</button>
            <p className="mt-4 text-center">
              Already have an account? <Link to={"/login"} style={{textDecoration: 'none'}}>Login</Link>
            </p>
          </form>
          <ToastContainer />
        </div>
      </div>
    </div>
  );
};

export default Signup;