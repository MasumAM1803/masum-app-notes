import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FiPlusCircle } from 'react-icons/fi';
import List from '../../components/notes/List';
import SearchBar from '../../components/SearchBar';
import LocaleContext from '../../context/LocaleContext';
import { deleteNote, getArchivedNotes, unarchiveNote } from '../../utils/network-data';

function Archived() {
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
    unarchiveNote(id).then((res) => {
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

  // eslint-disable-next-line max-len
  const filteredNotes = notes ? notes.filter((note) => note.title.toLowerCase().includes(keyword.toLowerCase())) : null;

  React.useEffect(() => {
    async function fetchNotesData() {
      const res = await getArchivedNotes();
      setNotes(res.data);
    }

    fetchNotesData();

    return () => {
      setNotes(null);
    };
  }, []);
  return (
    <>
      {
                filteredNotes === null ? (
                  <p className="notes-list__empty-message">{locale === 'id' ? 'Catatan Tidak Ditemukan' : 'Notes Not Found'}</p>
                ) : (
                  <>
                    <h1 className="note__title">{locale === 'id' ? 'Catatan Arsip' : 'Archived Notes'}</h1>
                    <SearchBar keyword={keyword} keywordChange={onKeywordChangeHandler} />
                    <List path="archived" notes={filteredNotes} onDelete={onDeleteHandler} onArchive={onArchiveHandler} />
                  </>
                )
            }
      <Link to="/add">
        <button type="button" className="add-new-page__action" aria-label="add"><FiPlusCircle /></button>
      </Link>
    </>
  );
}

export default Archived;
