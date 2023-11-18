import React from 'react';
import AuthContext from '../../context/AuthContext';
import { getUserLogged, login, putAccessToken } from '../../utils/network-data';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
    // const [email, setEmail] = React.useState('');
    // const [password, setPassword] = React.useState('');
    const [email, setEmail] = React.useState('masum.notes@gmail.com');
    const [password, setPassword] = React.useState('abC123()');
    const { setAuthedUser } = React.useContext(AuthContext);

    const navigate = useNavigate();

    function onEmailChangeHandler(event) {
      setEmail(event.target.value);
    }

    function onPasswordChangeHandler(event) {
        setPassword(event.target.value);
    }

    function onSubmitHandler(event) {
      event.preventDefault();
   
      login({ email, password })
        .then((res) => {
          if (!res.error) {
            putAccessToken(res.data.accessToken)
            getUserLogged()
              .then((res) => {
                if (!res.error) {
                  console.log(res.data)
                  setAuthedUser(res.data)
                } else {
                  setAuthedUser(null)
                }
                navigate('/')
            })
          }
        })
    }
     
    return (
      <section className='login-page'>
        <h2>LOGIN</h2>
        <form onSubmit={onSubmitHandler} className='login-input'>
          <input type="email" placeholder='Email' value={email} onChange={onEmailChangeHandler} />
          <input type="password" placeholder='Password' value={password} onChange={onPasswordChangeHandler} />
          <button>Masuk</button>
        </form>
        {/* <p>Belum punya akun? <Link to="/register">Daftar di sini.</Link></p> */}
      </section>
    );
}

export default Login;
