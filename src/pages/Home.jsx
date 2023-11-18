import React from 'react';
import List from '../components/notes/List';
import SearchBar from '../components/SearchBar';
import LocaleContext from '../context/LocaleContext';
import { archiveNote, deleteNote, getActiveNotes } from '../utils/network-data';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { FiPlusCircle } from 'react-icons/fi';

function Home() {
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
        archiveNote(id).then((res) => {
            if (!res.error) {
                setNotes(res.data);
                navigate('/notes/archived');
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
        getActiveNotes()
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
                        <h1>{locale === 'id' ? 'Catatan Aktif' : 'Active Notes'}</h1>
                        <List notes={filteredNotes} onDelete={onDeleteHandler} onArchive={onArchiveHandler} />
                    </>
                )
            }
                <Link to='/add'>
                    <button className='add-new-page__action'><FiPlusCircle /></button>
                </Link>
        </>
    );
}

export default Home;
