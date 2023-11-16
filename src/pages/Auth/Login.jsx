import React from 'react';
import LoginInput from '../../components/forms/LoginInput';
import { login } from '../../utils/network-data';
import { Link } from 'react-router-dom';

function Login() {
    async function onLogin({ email, password }) {
        const { error, data } = await login({ email, password });
     
        if (!error) {
          loginSuccess(data);
        }
      }
     
      return (
        <section className='login-page'>
          <h2>LOGIN</h2>
          <LoginInput login={onLogin} />
          {/* <p>Belum punya akun? <Link to="/register">Daftar di sini.</Link></p> */}
        </section>
      );
}

export default Login;
