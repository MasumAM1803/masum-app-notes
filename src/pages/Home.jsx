/* eslint-disable max-len */
import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FiPlusCircle } from 'react-icons/fi';
import List from '../components/notes/List';
import SearchBar from '../components/SearchBar';
import LocaleContext from '../context/LocaleContext';
import { archiveNote, deleteNote, getActiveNotes } from '../utils/network-data';

function Home() {
  const [notes, setNotes] = React.useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [keyword, setKeyword] = React.useState(() => searchParams.get('keyword') || '');
  const { locale } = React.useContext(LocaleContext);

  const onDeleteHandler = (id) => {
    deleteNote(id)
      .then((res) => {
        if (!res.error) {
          setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));
        }
      })
      .catch((e) => {
        alert(e);
      });
  };

  const onArchiveHandler = (id) => {
    archiveNote(id).then((res) => {
      if (!res.error) {
        setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));
      } else {
        setNotes(null);
      }
    });
  };

  function onKeywordChangeHandler(value) {
    setKeyword(value);
    setSearchParams({ value });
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
  }, []);

  // eslint-disable-next-line max-len
  const filteredNotes = notes ? notes.filter((note) => note.title.toLowerCase().includes(keyword.toLowerCase())) : null;

  return (
    <>
      {
                filteredNotes === null ? (
                  <p className="notes-list__empty-message">{locale === 'id' ? 'Catatan Tidak Ditemukan' : 'Notes Not Found'}</p>
                ) : (
                  <>
                    <h1 className="note__title">{locale === 'id' ? 'Catatan Aktif' : 'Active Notes'}</h1>
                    <SearchBar keyword={keyword} keywordChange={onKeywordChangeHandler} />
                    <List notes={filteredNotes} onDelete={onDeleteHandler} onArchive={onArchiveHandler} />
                  </>
                )
            }
      <Link to="/add">
        <button type="button" className="add-new-page__action" aria-label="add"><FiPlusCircle /></button>
      </Link>
    </>
  );
}

export default Home;
