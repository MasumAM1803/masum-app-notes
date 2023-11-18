import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import LocaleContext from '../../context/LocaleContext';
import useInput from '../../hooks/useInput';
import { register } from '../../utils/network-data';

function Register() {
  const [name, onNameChangeHandler] = useInput('');
  const [email, onEmailChangeHandler] = useInput('');
  const [password, onPasswordChangeHandler] = useInput('');
  const { locale } = React.useContext(LocaleContext);

  const navigate = useNavigate();

  function onSubmitHandler(event) {
    event.preventDefault();

    register({ name, email, password }).then((res) => {
      if (!res.error) {
        navigate('/');
      }
    });
  }

  return (
    <section className="input-register">
      <h2>{locale === 'id' ? 'DAFTAR' : 'REGISTER'}</h2>
      <form onSubmit={onSubmitHandler} className="register-input">
        <input type="text" placeholder={locale === 'id' ? 'Nama' : 'Name'} value={name} onChange={onNameChangeHandler} />
        <input type="email" placeholder="Email" value={email} onChange={onEmailChangeHandler} />
        <input type="password" placeholder={locale === 'id' ? 'Kata Sandi' : 'Password'} autoComplete="current-password" value={password} onChange={onPasswordChangeHandler} />
        <button type="submit">{locale === 'id' ? 'Masuk' : 'Register'}</button>
      </form>
      {
                locale === 'id' ? (
                  <p>
                    Sudah punya akun?
                    {' '}
                    <Link to="/">Login di sini</Link>
                  </p>
                ) : (
                  <p>
                    Already have an account?
                    {' '}
                    <Link to="/register">Login here</Link>
                  </p>
                )
            }
    </section>
  );
}

export default Register;
