import React from 'react';
import LocaleContext from '../../context/LocaleContext';
import { register } from '../../utils/network-data';
import { Link, useNavigate } from 'react-router-dom';

function Register() {
    const [name, setName] = React.useState('');
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const { locale } = React.useContext(LocaleContext);

    const navigate = useNavigate();

    function onNameChangeHandler(event) {
        setName(event.target.value);
    }

    function onEmailChangeHandler(event) {
        setEmail(event.target.value);
    }

    function onPasswordChangeHandler(event) {
        setPassword(event.target.value);
    }

    function onSubmitHandler(event) {
        event.preventDefault();
     
        register({name, email, password}).then((res) => {
            if (!res.error) {
                navigate('/')
            }
        })
    }

    return (
        <section className='input-register'>
            <h2>{locale === 'id' ? 'DAFTAR' : 'REGISTER'}</h2>
            <form onSubmit={onSubmitHandler} className='register-input'>
            <input type="text" placeholder={locale === 'id' ? 'Nama' : 'Name'} value={name} onChange={onNameChangeHandler} />
            <input type="email" placeholder="Email" value={email} onChange={onEmailChangeHandler} />
            <input type="password" placeholder={locale === 'id' ? 'Kata Sandi' : 'Password'} autoComplete='current-password' value={password} onChange={onPasswordChangeHandler} />
            <button>{locale === 'id' ? 'Masuk' : 'Register'}</button>
            </form>
            {
                locale === 'id' ? <p>Sudah punya akun? <Link to="/">Login di sini</Link></p> : <p>Already have an account? <Link to="/register">Login here</Link></p>
            }
        </section>
      )
}

export default Register;