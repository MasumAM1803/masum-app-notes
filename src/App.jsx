import React from 'react';
import TopNav from './components/navigations/TopNav';
import Router from './route/Router';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import { Route, Routes } from 'react-router-dom';
import { getUserLogged } from './utils/network-data';

function App () {
  const [authedUser, setAuthedUser] = React.useState(null);

  React.useEffect(() => {
      getUserLogged().then((data) => {
        setAuthedUser(data.data);
      })
  }, [])

  if (authedUser === null) {
    return (
      <div className='contact-app'>
        <header className='contact-app__header'>
          <h1>Notes App</h1>
        </header>
        <main>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>
      </div>
    )
  }

  return (
    <>
      <div className='app-container'>
        <header>
          <TopNav />
        </header>
        <main>
          <Router />
        </main>
      </div>
    </> 
  )
}

export default App;
