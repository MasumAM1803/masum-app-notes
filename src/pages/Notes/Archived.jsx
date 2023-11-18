import React from 'react';
import List from '../../components/notes/List';
import SearchBar from '../../components/SearchBar';
import LocaleContext from '../../context/LocaleContext';
import { deleteNote, getArchivedNotes, unarchiveNote } from '../../utils/network-data';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { FiPlusCircle } from 'react-icons/fi';

function Archived() {
    const [notes, setNotes] = React.useState([]);
    const [searchParams, setSearchParams] = useSearchParams();
    const [keyword, setKeyword] = React.useState(() => {
        return searchParams.get('keyword') || ''
    });
    const { locale } = React.useContext(LocaleContext);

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

    const onArchiveHandler = (id) => {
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
                    <p className="notes-list__empty-message">{locale === 'id' ? 'Catatan Tidak Ditemukan' : 'Notes Not Found'}</p>
                ) : (
                    <>
                        <SearchBar keyword={keyword} keywordChange={onKeywordChangeHandler} />
                        <h1>{locale === 'id' ? 'Catatan Arsip' : 'Archived Notes'}</h1>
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
