import React from 'react';
import List from '../../components/List';
import SearchBar from '../../components/SearchBar';
import { deleteNote, getArchivedNotes, unarchiveNote } from '../../utils/network-data';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { FiPlusCircle } from 'react-icons/fi';

function Archived() {
    const [notes, setNotes] = React.useState([]);
    const [searchParams, setSearchParams] = useSearchParams();
    const [keyword, setKeyword] = React.useState(() => {
        return searchParams.get('keyword') || ''
    });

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

    function onKeywordChangeHandler(keyword) {
        setKeyword(keyword)
        setSearchParams({ keyword })
    }

    const filteredNotes = notes.filter((note) => {
        return note.title.toLowerCase().includes(keyword.toLowerCase());
    })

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
                        <SearchBar keyword={keyword} keywordChange={onKeywordChangeHandler} />
                        <h1>Archived Notes</h1>
                        <List path='archived' notes={filteredNotes} onDelete={onDeleteHandler} onArchive={onArchiveHandler} />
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
