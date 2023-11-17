import React from 'react';
import List from '../components/List';
import { getActiveNotes } from '../utils/network-data';
import { Link } from 'react-router-dom';

function Home() {
    const [notes, setNotes] = React.useState([]);

    React.useEffect(() => {
        getActiveNotes().then((data) => {
            setNotes(data);
        })
    })
    return (
        <>
            {
                notes === null ? (
                    <p className="notes-list__empty-message">Notes Not Found</p>
                ) : (
                    <>
                        {/* <SearchBar keyword={this.state.keyword} keywordChange={this.onKeywordChangeHandler} /> */}
                        <h1>All Notes</h1>
                        {/* <List path='home' notes={notes} onDelete={null} onArchive={null} /> */}
                    </>
                )
            }
                {/* <Link to='/add'>
                    <button className='add-new-page__action'><FiPlusCircle /></button>
                </Link> */}
        </>
    );
}

export default Home;
