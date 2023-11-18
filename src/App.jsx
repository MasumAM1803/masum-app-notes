import React from 'react';
import TopNav from './components/navigations/TopNav';
import Router from './route/Router';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import { Link, Route, Routes } from 'react-router-dom';
import { getUserLogged } from './utils/network-data';
import AuthContext from './context/AuthContext';

function App () {
  const [authedUser, setAuthedUser] = React.useState(null);
  // const [locale, setLocale] = React.useState('id');

  const AuthContextValue = React.useMemo(() => {
    return {
      authedUser,
      setAuthedUser,
    };
  }, [authedUser]);

  React.useEffect(() => {
      getUserLogged().then((res) => {
        if (!res.error) {
          setAuthedUser(res.data);
        } else {
          setAuthedUser(null)
        }
      })
  }, [])

  // const toggleLocale = () => {
  //   setLocale((prevLocale) => {
  //     return prevLocale === 'id' ? 'en' : 'id';
  //   });
  // };
  // const localeContextValue = React.useMemo(() => {
  //   return {
  //     locale,
  //     toggleLocale
  //   };
  // }, [locale]);
  
  return (
    <AuthContext.Provider value={AuthContextValue}>
      {
        authedUser ? (
          <div className='app-container'>
            <header>
              <h1><Link to="/">Notes App</Link></h1>
              <TopNav />
            </header>
            <main>
              <Router />
            </main>
          </div>
        ) : (
          <div className='app-container'>
            <header>
              <h1><Link to="/">Notes App</Link></h1>
              <TopNav />
            </header>
            <main>
              <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/register" element={<Register />} />
              </Routes>
            </main>
          </div>
        )
      }
    </AuthContext.Provider>
  )
}

export default App;
