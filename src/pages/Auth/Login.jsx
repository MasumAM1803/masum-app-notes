import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';
import LocaleContext from '../../context/LocaleContext';
import useInput from '../../hooks/useInput';
import { getUserLogged, login, putAccessToken } from '../../utils/network-data';

function Login() {
  const [email, onEmailChangeHandler] = useInput('');
  const [password, onPasswordChangeHandler] = useInput('');
  const { locale } = React.useContext(LocaleContext);
  const { setAuthedUser } = React.useContext(AuthContext);

  const navigate = useNavigate();

  function onSubmitHandler(event) {
    event.preventDefault();

    login({ email, password })
      .then((res) => {
        if (!res.error) {
          putAccessToken(res.data.accessToken);
          getUserLogged()
            .then((response) => {
              if (!response.error) {
                setAuthedUser(response.data);
              } else {
                setAuthedUser(null);
              }
              navigate('/');
            });
        }
      });
  }

  return (
    <section className="input-login">
      <h2>{locale === 'id' ? 'MASUK' : 'LOGIN'}</h2>
      <form onSubmit={onSubmitHandler} className="login-input">
        <input type="email" placeholder="Email" value={email} onChange={onEmailChangeHandler} />
        <input type="password" placeholder={locale === 'id' ? 'Kata Sandi' : 'Password'} value={password} onChange={onPasswordChangeHandler} />
        <button type="submit">{locale === 'id' ? 'Masuk' : 'Login'}</button>
      </form>
      {
          locale === 'id' ? (
            <p className="">
              Belum punya akun?
              {' '}
              <Link to="/register">Daftar di sini.</Link>
            </p>
          ) : (
            <p>
              Don&apos;t have an account?
              {' '}
              <Link to="/register">Register here.</Link>
            </p>
          )
        }
    </section>
  );
}

export default Login;
