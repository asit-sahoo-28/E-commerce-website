import React from 'react'
import "./CSS/Loginsignup.css"
const LoginSignup = () => {
  return (
    <div className='loginsignup'>
      <div className="loginsignup-container">
        <h1>Signup</h1>
        <div className="loginsignup-field">
          <input type="text" placeholder='Your Name'  />
          <input type="Email" placeholder='Email Address'  />
          <input type="password" placeholder='Password'  />
        </div>
        <button>Continue</button>
        <p className="loginsignup-login">
          Alredy have an account? <span>Login here</span>
        </p>
        <div className="loginsignup-aggree">
          <input type="checkbox" name='' id='' />
          <p>By continuing, i agree to the terms of use & privacy</p>
        </div>
      </div>
    </div>
  )
}

export default LoginSignup