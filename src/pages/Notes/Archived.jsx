import React from 'react';
import List from '../../components/List';
import { deleteNote, getArchivedNotes, unarchiveNote } from '../../utils/network-data';
import { Link, useNavigate } from 'react-router-dom';
import { FiPlusCircle } from 'react-icons/fi';

function Archived() {
    const [notes, setNotes] = React.useState([]);
    const navigate = useNavigate();
    
    const onDeleteHandler = (id) => {
        deleteNote(id)
            .then((res) => {
                if (!res.error) {
                }
            })
            .catch((e) => {
                alert(e)
            })
    }

    const onArchiveHandler = (id, archived) => {
        unarchiveNote(id).then((res) => {
            if (!res.error) {
                setNotes(res.data);
                navigate('/');
            } else {
                setNotes(null);
            }
        })
    }

    React.useEffect(() => {
        getArchivedNotes()
            .then((res) => {
                if (!res.error) {
                    setNotes(res.data)
                }
            })
            .catch((e) => {
                console.log(e);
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
                        <h1>Archived Notes</h1>
                        <List path='archived' notes={notes} onDelete={onDeleteHandler} onArchive={onArchiveHandler} />
                    </>
                )
            }
                <Link to='/add'>
                    <button className='add-new-page__action'><FiPlusCircle /></button>
                </Link>
        </>
    );
}

export default Archived;
