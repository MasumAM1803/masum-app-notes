import React from 'react';
import { register } from '../../utils/network-data';
import { useNavigate } from 'react-router-dom';

function Register() {
    const [name, setName] = React.useState('');
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');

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
        <form onSubmit={onSubmitHandler} className='register-input'>
          <input type="text" placeholder="Nama" value={name} onChange={onNameChangeHandler} />
          <input type="email" placeholder="Email" value={email} onChange={onEmailChangeHandler} />
          <input type="password" placeholder="Password" autoComplete='current-password' value={password} onChange={onPasswordChangeHandler} />
          <button>Register</button>
        </form>
      )
}

export default Register;