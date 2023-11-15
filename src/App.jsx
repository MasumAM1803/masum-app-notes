import React from 'react';
import TopNav from './components/navigations/TopNav';
import Router from './route/Router';
import { getAllNotes } from './utils/local-data';

class App extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      notes: getAllNotes()
    }
  }


  render() {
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
}

export default App;
