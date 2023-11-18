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
                    setNotes(prevNotes => prevNotes.filter(note => note.id !== id))
                }
            })
            .catch((e) => {
                alert(e)
            })
    }

    const onArchiveHandler = (id) => {
        archiveNote(id).then((res) => {
            if (!res.error) {
                setNotes(prevNotes => prevNotes.filter(note => note.id !== id))
            } else {
                setNotes(null);
            }
        })
    }

    function onKeywordChangeHandler(keyword) {
        setKeyword(keyword)
        setSearchParams({ keyword })
    }

    React.useEffect(() => {
        async function fetchNotesData() {
            const res = await getActiveNotes();
            setNotes(res.data);
        }

        fetchNotesData();

        return () => {
            setNotes(null);
          };
    }, [])

    const filteredNotes = notes ? notes.filter((note) => {
        return note.title.toLowerCase().includes(keyword.toLowerCase());
    }) : null;

    return (
        <>
            {
                filteredNotes === null ? (
                    <p className="notes-list__empty-message">{locale === 'id' ? 'Catatan Tidak Ditemukan' : 'Notes Not Found'}</p>
                ) : (
                    <>
                        <h1 className='note__title'>{locale === 'id' ? 'Catatan Aktif' : 'Active Notes'}</h1>
                        <SearchBar keyword={keyword} keywordChange={onKeywordChangeHandler} />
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
