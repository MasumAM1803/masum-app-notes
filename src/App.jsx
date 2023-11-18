import React from 'react';
import TopNav from './components/navigations/TopNav';
import Router from './route/Router';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import { Link, Route, Routes } from 'react-router-dom';
import { getUserLogged } from './utils/network-data';
import AuthContext from './context/AuthContext';
import ThemeContext from './context/ThemeContext';
import LocaleContext from './context/LocaleContext';
// import useThemes from './hooks/useTheme';

function App () {
  const root = document.getElementById('root');
  const [authedUser, setAuthedUser] = React.useState(null);
  // const [theme, onChangeTheme] = useThemes();
  // const [locale, toggleLocale] = useLocale();
  const [theme, setTheme] = React.useState('dark');
  const [locale, setLocale] = React.useState('id');

  const AuthContextValue = React.useMemo(() => {
    return {
      authedUser,
      setAuthedUser,
    };
  }, [authedUser]);

  const onChangeTheme = () => {
    setTheme((prevTheme) => {
      let changedTheme = prevTheme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', changedTheme);
      root.setAttribute('data-theme', changedTheme);
      return changedTheme;
    });
  };

  const toggleLocale = () => {
    setLocale((prevLocale) => {
      localStorage.setItem('locale', (prevLocale === 'id' ? 'en' : 'id'));
      return prevLocale === 'id' ? 'en' : 'id';
    });
  };

  const themeContextValue = React.useMemo(() => {
    return {
      theme,
      onChangeTheme,
    };
  }, [theme]);

  const localeContextValue = React.useMemo(() => {
    return {
      locale,
      toggleLocale,
    };
  }, [locale]);
  
  React.useEffect(() => {
      getUserLogged().then((res) => {
        if (!res.error) {
          setAuthedUser(res.data);
        } else {
          setAuthedUser(null)
        }
      })

      if (localStorage.locale && ['id', 'en'].includes(localStorage.locale)) {
        setLocale(localStorage.locale)
      }

      if (localStorage.theme && ['dark', 'light'].includes(localStorage.theme)) {
        root.setAttribute('data-theme', localStorage.theme);
        setTheme(localStorage.theme)
      }
  }, [])

  return (
    <ThemeContext.Provider value={themeContextValue}>
      <LocaleContext.Provider value={localeContextValue}>
        <AuthContext.Provider value={AuthContextValue}>
          {
            authedUser ? (
              <div className='app-container'>
                <header>
                  <h1><Link to="/">{locale === 'id' ? 'Aplikasi Catatan' : 'Notes App'}</Link></h1>
                  <TopNav />
                </header>
                <main>
                  <Router />
                </main>
              </div>
            ) : (
              <div className='app-container'>
                <header>
                  <h1><Link to="/">{locale === 'id' ? 'Aplikasi Catatan' : 'Notes App'}</Link></h1>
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
      </LocaleContext.Provider>
    </ThemeContext.Provider>
  )
}

export default App;
